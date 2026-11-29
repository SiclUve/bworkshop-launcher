// Lit le texte d'une photo d'écran (reconnaissance de texte de macOS, framework Vision).
// Usage : swift lire_ecran.swift photo.png  → une ligne par texte reconnu.
import AppKit
import Vision

let args = CommandLine.arguments
guard args.count > 1, let image = NSImage(contentsOfFile: args[1]),
      let cg = image.cgImage(forProposedRect: nil, context: nil, hints: nil) else {
    FileHandle.standardError.write("photo illisible\n".data(using: .utf8)!)
    exit(1)
}
let requete = VNRecognizeTextRequest()
requete.recognitionLevel = .accurate
requete.recognitionLanguages = ["fr-FR", "en-US"]
try VNImageRequestHandler(cgImage: cg).perform([requete])
for r in requete.results ?? [] {
    if let t = r.topCandidates(1).first { print(t.string) }
}
