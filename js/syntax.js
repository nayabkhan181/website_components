/* ==========================================================================
   WebParts Lab — Simple Single-Pass Syntax Highlighter
   Escapes code safely and highlights HTML, CSS, and JavaScript for study.
   ========================================================================== */

window.WebPartsSyntax = (function () {
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightHtmlLine(line) {
    const escaped = escapeHtml(line);
    // Single-pass match for comments, tags, attributes, and strings
    return escaped.replace(
      /(&lt;!--.*?--&gt;)|(&lt;\/?[a-zA-Z0-9-]+)|([a-zA-Z-]+)(=)(&quot;.*?&quot;|"[^"]*"|'[^']*')/g,
      function (_, comment, tag, attr, eq, str) {
        if (comment) return `<span class="tok-comm">${comment}</span>`;
        if (tag) return `<span class="tok-tag">${tag}</span>`;
        if (attr) {
          return `<span class="tok-attr">${attr}</span>${eq}<span class="tok-str">${str}</span>`;
        }
        return _;
      }
    );
  }

  function highlightCssLine(line) {
    const escaped = escapeHtml(line);
    return escaped.replace(
      /(\/\*.*?\*\/)|(\b[a-z-]+(?=\s*:))|(--[a-z0-9-]+)|(\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms)?\b)|('[^']*'|"[^"]*")/gi,
      function (_, comment, prop, cssVar, num, str) {
        if (comment) return `<span class="tok-comm">${comment}</span>`;
        if (prop) return `<span class="tok-prop">${prop}</span>`;
        if (cssVar) return `<span class="tok-attr">${cssVar}</span>`;
        if (num) return `<span class="tok-num">${num}</span>`;
        if (str) return `<span class="tok-str">${str}</span>`;
        return _;
      }
    );
  }

  function highlightJsLine(line) {
    const escaped = escapeHtml(line);
    return escaped.replace(
      /(\/\/.*$)|('[^']*'|"[^"]*"|`[^`]*`)|\b(const|let|var|function|return|if|else|for|of|in|new|true|false|null|document|window|classList|addEventListener|querySelector|querySelectorAll)\b|\b(\d+(?:\.\d+)?)\b/g,
      function (_, comment, str, kw, num) {
        if (comment) return `<span class="tok-comm">${comment}</span>`;
        if (str) return `<span class="tok-str">${str}</span>`;
        if (kw) return `<span class="tok-kw">${kw}</span>`;
        if (num) return `<span class="tok-num">${num}</span>`;
        return _;
      }
    );
  }

  function renderCodeLines(code, lang) {
    const lines = code.replace(/\r\n/g, '\n').split('\n');
    return lines
      .map((line, index) => {
        let html;
        if (lang === 'html') html = highlightHtmlLine(line);
        else if (lang === 'css' || lang === 'tokens') html = highlightCssLine(line);
        else if (lang === 'js') html = highlightJsLine(line);
        else html = escapeHtml(line);

        return (
          `<div class="code-line">` +
          `<span class="code-ln">${index + 1}</span>` +
          `<span class="code-line-text">${html || ' '}</span>` +
          `</div>`
        );
      })
      .join('');
  }

  return { renderCodeLines };
})();
