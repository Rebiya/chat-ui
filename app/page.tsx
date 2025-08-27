export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-2xl font-semibold">Welcome to Chatbot UI</h1>
      <p className="text-muted-foreground">Select a language to continue:</p>
      <div className="flex items-center gap-4">
        <a href="/en" className="underline">English</a>
      </div>
      <div className="mt-8 flex items-center gap-4 text-sm">
        <a href="/en/login" className="underline">Login</a>
        <a href="/en/setup" className="underline">Setup</a>
        <a href="/en/help" className="underline">Help</a>
      </div>
    </main>
  )
} 