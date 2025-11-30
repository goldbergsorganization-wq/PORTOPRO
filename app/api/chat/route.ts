import { createClient } from "@/lib/supabase/server"
import { generateText } from "ai"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()

  // Fetch user context (certificates, applications, profile)
  const [{ data: profile }, { data: certificates }, { data: applications }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase.from("certificates").select("title").eq("user_id", user.id),
    supabase.from("job_applications").select("status").eq("user_id", user.id),
  ])

  // Get chat history
  const { data: history } = await supabase
    .from("ai_messages")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true })
    .limit(10)

  try {
    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      system: `You are a helpful AI assistant for port workers. You help them with job hunting, certification management, and career advice. 
      
      User Profile:
      - Name: ${profile?.full_name}
      - Location: ${profile?.location}
      - Certifications: ${certificates?.map((c) => c.title).join(", ") || "None"}
      - Pending Applications: ${applications?.filter((a) => a.status === "pending").length || 0}`,
      messages: [
        ...(history?.map((msg) => ({
          role: msg.role as "user" | "assistant",
          content: msg.content,
        })) || []),
        {
          role: "user" as const,
          content: body.message,
        },
      ],
    })

    // Save user message
    await supabase.from("ai_messages").insert([
      {
        user_id: user.id,
        role: "user",
        content: body.message,
      },
    ])

    // Save assistant response
    await supabase.from("ai_messages").insert([
      {
        user_id: user.id,
        role: "assistant",
        content: text,
      },
    ])

    return NextResponse.json({ message: text })
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
