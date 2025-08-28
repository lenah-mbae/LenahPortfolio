export default function Resume() {
    return (
      <div className="p-8 text-center">
        <h1 className="text-3xl font-bold mb-4">My Resume</h1>
        <p className="mb-4 text-gray-600">
          Thank you for taking the time to view my resume. You can open it below or
          download a copy.
        </p>
        <a  
          href="/Lenah_Resume.pdf"  
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
        >
          Open Resume
        </a>
      </div>
    );
  }