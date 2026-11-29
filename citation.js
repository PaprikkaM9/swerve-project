const citation = document.querySelector(".swerve-citation");
const citationButton = citation.querySelector(".swerve-citation__copy");
const citationText = citation.querySelector("code");
const citationStatus = citation.querySelector(".swerve-citation__status");
let citationFeedback;

if (citation.dataset.ready === "true") {
  citationButton.disabled = false;

  citationButton.addEventListener("click", async () => {
    window.clearTimeout(citationFeedback);
    try {
      await navigator.clipboard.writeText(citationText.textContent.trim());
      citationButton.textContent = "Copied";
      citationStatus.textContent = "BibTeX citation copied.";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(citationText);
      selection.removeAllRanges();
      selection.addRange(range);
      citationButton.textContent = "Text selected";
      citationStatus.textContent = "Citation selected. Use your keyboard to copy it.";
    }
    citationFeedback = window.setTimeout(() => {
      citationButton.textContent = "Copy BibTeX";
      citationStatus.textContent = "";
    }, 2200);
  });
}
