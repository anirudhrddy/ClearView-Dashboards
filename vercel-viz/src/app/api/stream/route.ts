export async function GET() {
  const stream = new ReadableStream({
    start(controller) {
      const interval = setInterval(() => {
        const data = { time: new Date().toISOString(), value: Math.random() };
        controller.enqueue(`data: ${JSON.stringify(data)}\n\n`);
      }, 1000);

      // Clean up the interval when the client closes the connection.
      return () => clearInterval(interval);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
