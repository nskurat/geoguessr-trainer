// Text of a PDF, page by page: the embedded text, or on a scanned page macOS's own OCR. For national sign and
// road standards, which are often scans (country-meta skill). macOS only; nothing to install.
//
//   npm run pdf:text -- <file.pdf> [first] [last] [languages]     languages: en-US (default), th-TH,en-US …
//   npm run pdf:text -- --png <file.pdf> <page> <out.png> [scale] render a page (a drawing) to Read it
import AppKit
import PDFKit
import Vision

func fail(_ message: String) -> Never {
  FileHandle.standardError.write((message + "\n").data(using: .utf8)!)
  exit(1)
}

func render(_ page: PDFPage, _ scale: CGFloat) -> CGImage? {
  let box = page.bounds(for: .mediaBox)
  guard let context = CGContext(
    data: nil, width: Int(box.width * scale), height: Int(box.height * scale), bitsPerComponent: 8, bytesPerRow: 0,
    space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue) else { return nil }
  context.setFillColor(.white)
  context.fill(CGRect(x: 0, y: 0, width: context.width, height: context.height))
  context.scaleBy(x: scale, y: scale)
  page.draw(with: .mediaBox, to: context)
  return context.makeImage()
}

func ocr(_ image: CGImage, _ languages: [String]) -> String {
  let request = VNRecognizeTextRequest()
  request.recognitionLevel = .accurate
  request.recognitionLanguages = languages
  request.usesLanguageCorrection = true
  do {
    try VNImageRequestHandler(cgImage: image).perform([request])
    return (request.results ?? []).compactMap { $0.topCandidates(1).first?.string }.joined(separator: "\n")
  } catch {
    return "OCR error: \(error.localizedDescription)"
  }
}

let usage = "usage: npm run pdf:text -- <file.pdf> [first] [last] [languages] | --png <file.pdf> <page> <out.png> [scale]"
var args = Array(CommandLine.arguments.dropFirst())
let png = args.first == "--png"
if png { args.removeFirst() }
guard args.count >= (png ? 3 : 1) else { fail(usage) }
guard let document = PDFDocument(url: URL(fileURLWithPath: args[0])) else { fail("cannot open \(args[0])") }

if png {
  guard let number = Int(args[1]), let page = document.page(at: number - 1) else { fail("no page \(args[1]) of \(document.pageCount)") }
  let scale = args.count > 3 ? Double(args[3]) ?? 1.6 : 1.6
  guard let image = render(page, CGFloat(scale)),
    let data = NSBitmapImageRep(cgImage: image).representation(using: .png, properties: [:]),
    (try? data.write(to: URL(fileURLWithPath: args[2]))) != nil else { fail("cannot write \(args[2])") }
  print(args[2])
} else {
  let first = max(1, args.count > 1 ? Int(args[1]) ?? 1 : 1)
  let last = min(args.count > 2 ? Int(args[2]) ?? document.pageCount : document.pageCount, document.pageCount)
  let languages = args.count > 3 ? args[3].split(separator: ",").map(String.init) : ["en-US"]
  print("pages: \(document.pageCount)")
  guard first <= last else { fail("no page \(first)") }
  for number in first...last {
    autoreleasepool {
      guard let page = document.page(at: number - 1) else { return }
      var text = page.string ?? ""
      var how = "text"
      // A scan has no embedded text, or only a stamp or page number.
      if text.trimmingCharacters(in: .whitespacesAndNewlines).count < 40, let image = render(page, 2) {
        text = ocr(image, languages)
        how = "ocr"
      }
      print("=== page \(number) [\(how)]\n\(text)")
    }
  }
}
