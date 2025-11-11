fetch('data/jobs.json')
  .then(response => response.json())
  .then(jobs => {
    const container = document.getElementById('job-list');
    jobs.forEach(job => {
      const card = document.createElement('div');
      card.className = 'job-card';
      card.innerHTML = `
        <h2>${job.name}</h2>
        <p>${job.description}</p>
        <a href="${job.link}">View details →</a>
      `;
      container.appendChild(card);
    });
  });