export default function useClipboard() {
  const copy = async (text) => {
    await navigator.clipboard.writeText(text);
    alert("Copied!");
  };
  return { copy };
}
