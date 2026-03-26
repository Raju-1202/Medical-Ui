const dummyPdfBase64 = "data:application/pdf;base64,JVBERi0xLjcKCjEgMCBvYmogICUgZW50cnkgcG9pbnQKPDwKICAvVHlwZSAvQ2F0YWxvZwogIC9QYWdlcyAyIDAgUgo+PgplbmRvYmoKCjIgMCBvYmoKPDwKICAvVHlwZSAvUGFnZXMKICAvTWVkaWFCb3ggWyAwIDAgMjAwIDIwMCBdCiAgL0NvdW50IDEKICAvS2lkcyBbIDMgMCBSIF0KPj4KZW5kb2JqCgozIDAgb2JqCjw8CiAgL1R5cGUgL1BhZ2UKICAvUGFyZW50IDIgMCBSCiAgL1Jlc291cmNlcyA8PAogICAgL0ZvbnQgPDwKICAgICAgL0YxIDQgMCBSCj4+CiAgPj4KICAvQ29udGVudHMgNSAwIFIKPj4KZW5kb2JqCgo0IDAgb2JqCjw8CiAgL1R5cGUgL0ZvbnQKICAvU3VidHlwZSAvVHlwZTEKICAvQmFzZUZvbnQgL1RpbWVzLVJvbWFuCj4+CmVuZG9iagoKNSAwIG9iago8PAogIC9MZW5ndGggMjIKPj4Kc3RyZWFtCkJUCjcwIDUwIFRECi9GMSAxMiBUZgooSGVsbG8sIHdvcmxkISkgVGoKRVQKZW5kc3RyZWFtCmVuZG9iagoKeHJlZgowIDYKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDEwIDAwMDAwIG4gCjAwMDAwMDAwNjcgMDAwMDAgbiAKMDAwMDAwMDE1NSAwMDAwMCBuIAowMDAwMDAwMjYzIDAwMDAwIG4gCjAwMDAwMDAzNTEgMDAwMDAgbiAKdHJhaWxlcgo8PAogIC9TaXplIDYKICAvUm9vdCAxIDAgUgo+PgpzdGFydHhyZWYKNDI0CiUlRU9GCg==";

export default function TestReports() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Test Reports</h1>

      {/* New Reports */}
      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <span className="text-blue-400 text-xl">ℹ️</span>
          </div>
          <div className="ml-3 flex-1 md:flex md:justify-between">
            <p className="text-sm text-blue-700">You have 2 new unread reports available.</p>
          </div>
        </div>
      </div>

      {/* Download Center */}
      <div className="bg-white shadow-sm ring-1 ring-gray-200 rounded-xl overflow-hidden">
        <div className="px-4 py-5 sm:px-6 flex justify-between items-center border-b border-gray-200">
          <h3 className="text-lg font-medium leading-6 text-gray-900">Download Center</h3>
        </div>
        <ul role="list" className="divide-y divide-gray-200">
          {[
            { name: 'Complete Blood Count.pdf', date: 'Oct 14, 2025' },
            { name: 'Lipid Profile.pdf', date: 'Oct 14, 2025' },
            { name: 'Liver Function Test.pdf', date: 'Aug 07, 2025' },
          ].map((report, idx) => (
            <li key={idx} className="flex items-center justify-between py-4 pl-4 pr-5 text-sm leading-6">
              <div className="flex w-0 flex-1 items-center">
                <span className="text-gray-400 text-xl mr-3">📄</span>
                <div className="ml-4 flex min-w-0 flex-1 gap-2">
                  <span className="truncate font-medium text-gray-900">{report.name}</span>
                  <span className="flex-shrink-0 text-gray-400 border-l border-gray-200 pl-2">{report.date}</span>
                </div>
              </div>
              <div className="ml-4 flex-shrink-0">
                <a href={dummyPdfBase64} download={report.name} className="inline-block font-medium text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-md transition-colors hover:bg-teal-100 cursor-pointer text-center">
                  Download PDF
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Trend Analysis  */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Trend Analysis: Cholesterol</h2>
        <div className="bg-white shadow-sm ring-1 ring-gray-200 rounded-xl p-6 h-64 flex items-center justify-center bg-gradient-to-tr from-gray-50 to-white">
          <p className="text-gray-500 italic">Analytical chart component loading...</p>
        </div>
      </div>
    </div>
  );
}
