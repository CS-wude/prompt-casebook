(() => {
  const dialog = document.querySelector('#search');
  const trigger = document.querySelector('[data-search-trigger]');
  const query = document.querySelector('#search-query');
  const results = document.querySelector('#search-results');
  const status = document.querySelector('#search-status');

  if (dialog && typeof dialog.showModal === 'function') {
    trigger.hidden = false;
    let indexRequest;

    async function updateSearch() {
      const value = query.value.trim().toLowerCase();
      results.replaceChildren();
      if (!value) {
        status.textContent = '输入关键词，搜索章节标题和正文。';
        return;
      }

      status.textContent = '正在搜索…';
      try {
        indexRequest ??= fetch(dialog.dataset.index).then(response => {
          if (!response.ok) throw new Error('Search index unavailable');
          return response.json();
        }).catch(error => {
          indexRequest = undefined;
          throw error;
        });

        const entries = await indexRequest;
        if (value !== query.value.trim().toLowerCase()) return;
        const words = value.split(/\s+/);
        const matches = entries.filter(entry => {
          const text = `${entry.title} ${entry.summary} ${entry.text}`.toLowerCase();
          return words.every(word => text.includes(word));
        });
        status.textContent = matches.length ? `找到 ${matches.length} 篇案例。` : '没有匹配的章节。';
        results.replaceChildren(...matches.map(entry => {
          const item = document.createElement('li');
          const link = document.createElement('a');
          const description = document.createElement('p');
          const position = entry.text.toLowerCase().indexOf(words[0]);
          const start = Math.max(0, position - 18);
          link.href = entry.url;
          link.textContent = entry.title;
          description.textContent = position < 0
            ? entry.summary
            : `${start ? '…' : ''}${entry.text.slice(start, start + 94)}${entry.text.length > start + 94 ? '…' : ''}`;
          link.append(description);
          item.append(link);
          return item;
        }));
      } catch {
        if (value === query.value.trim().toLowerCase()) {
          status.textContent = '搜索暂不可用，请通过全书目录阅读。';
        }
      }
    }

    trigger.addEventListener('click', () => {
      dialog.showModal();
      query.focus();
      updateSearch();
    });
    query.addEventListener('input', updateSearch);
  }

  const chapter = document.querySelector('#chapter-content');
  if (!chapter) return;

  const outline = document.querySelector('#chapter-outline');
  const headings = [...chapter.querySelectorAll('h2[id]')];
  if (headings.length) {
    outline.parentElement.hidden = false;
    outline.append(...headings.map(heading => {
      const link = document.createElement('a');
      link.href = `#${encodeURIComponent(heading.id)}`;
      link.textContent = heading.textContent;
      return link;
    }));
  }

  const promptHeading = headings.find(heading => heading.textContent.trim() === '一句话审查提示词');
  const prompt = promptHeading?.nextElementSibling;
  if (prompt?.tagName !== 'BLOCKQUOTE' || !navigator.clipboard?.writeText) return;

  const actions = document.createElement('div');
  actions.className = 'prompt-actions';
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.className = 'secondary-button';
  copy.textContent = '复制提示词';
  const feedback = document.createElement('span');
  feedback.setAttribute('role', 'status');
  actions.append(copy, feedback);
  prompt.after(actions);

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(prompt.innerText.trim());
      feedback.textContent = '已复制。';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(prompt);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent = '已选中提示词，可手动复制。';
    }
  });
})();
