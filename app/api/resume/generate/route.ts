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

  try {
    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      prompt: `Generate a professional resume for a port worker with the following information:
      
      Name: ${body.fullName}
      Location: ${body.location}
      Skills: ${body.skills.join(", ")}
      Experience: ${body.experience}
      Education: ${body.education}
      Certifications: ${body.certifications.join(", ")}
      
      Format it as a professional resume in markdown format.`,
    })

    // Save resume to database
    const { data, error } = await supabase
      .from("resume_requests")
      .insert([
        {
          user_id: user.id,
          content: text,
        },
      ])
      .select()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({
      id: data[0].id,
      content: text,
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate resume" }, { status: 500 })
  }
}
