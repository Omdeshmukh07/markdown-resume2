async function loadResume() {
  try {
    const res = await fetch("/api/resume");
    if (!res.ok) {
      document.getElementById("resume").textContent = `Failed to load resume (status ${res.status})`;
      return;
    }
    const data = await res.json();
    // Convert markdown to HTML and sanitize the output to prevent XSS
    const rawHtml = marked.parse(data.content);
    if (window.DOMPurify && typeof DOMPurify.sanitize === 'function') {
      document.getElementById("resume").innerHTML = DOMPurify.sanitize(rawHtml);
    } else {
      // Fallback: if DOMPurify isn't available, insert as text to avoid XSS
      console.warn('DOMPurify not available — rendering raw HTML as text');
      document.getElementById("resume").textContent = data.content;
    }
  } catch (err) {
    console.error('Error fetching resume:', err);
    document.getElementById("resume").textContent = 'Error loading resume.';
  }
}

window.addEventListener('load', loadResume);
