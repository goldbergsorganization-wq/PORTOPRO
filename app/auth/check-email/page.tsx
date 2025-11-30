export default function CheckEmailPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background flex items-center justify-center p-4">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Confira seu Email</h1>
        <p className="text-muted-foreground">
          Enviamos um link de confirmação para seu email.
          <br />
          Clique no link para confirmar sua conta.
        </p>
      </div>
    </div>
  )
}
