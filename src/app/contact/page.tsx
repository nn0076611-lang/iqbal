export default function Contact() {
  return (
    <div className="p-6 text-center">

      <h1 className="text-3xl font-bold mb-4">Send Suggestions 💡</h1>

      <form className="max-w-md mx-auto flex flex-col gap-4">

        <input
          type="text"
          placeholder="Your Name"
          className="p-2 border rounded"
        />

        <input
          type="email"
          placeholder="Email"
          className="p-2 border rounded"
        />

        <textarea
          placeholder="Your Suggestion"
          className="p-2 border rounded"
        />

        <button className="bg-orange-600 text-white p-2 rounded hover:bg-orange-700">
          Send
        </button>

      </form>

    </div>
  );
}