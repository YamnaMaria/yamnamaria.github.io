document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('projectContent');
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const project = window.portfolioProjects?.[id];

  if (!project) {
    document.title = 'Project Not Found — Yamna Maria';
    container.innerHTML = `
      <div class="rounded-[2rem] border border-white/10 bg-[#111827] p-8 sm:p-12">
        <p class="text-xs font-extrabold tracking-[.2em] uppercase text-violet-400">Project not found</p>
        <h1 class="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight">This project link doesn't exist.</h1>
        <p class="mt-5 text-slate-400 leading-7">Choose a project from the portfolio to view its details.</p>
        <a href="index.html#projects" class="mt-8 inline-flex rounded-full bg-violet-600 px-6 py-4 text-sm font-extrabold text-white">Browse projects <i class="fa-solid fa-arrow-right ml-3"></i></a>
      </div>`;
    return;
  }

  document.title = `${project.title} — Project Details | Yamna Maria`;
  const list = items => items.map(item => `<li class="flex items-start gap-3 text-sm leading-7 text-slate-300"><span class="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-violet-400"></span>${item}</li>`).join('');
  const tags = items => items.map(item => `<span class="tag">${item}</span>`).join('');

  container.innerHTML = `
    <a href="index.html#projects" class="hidden sm:inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-violet-300 transition mb-10"><i class="fa-solid fa-arrow-left"></i> Back to all projects</a>
    <div class="grid lg:grid-cols-[1fr_.72fr] gap-10 lg:gap-14 items-center">
      <div>
        <p class="text-xs font-extrabold tracking-[.22em] uppercase text-violet-400">${project.category}</p>
        <h1 class="mt-5 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-.065em] leading-[1.02]">${project.title}<span class="text-violet-400">.</span></h1>
        <p class="mt-7 max-w-2xl text-lg leading-8 text-slate-300">${project.summary}</p>
        <div class="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[.04] px-4 py-3 text-xs font-bold text-slate-300"><span class="w-2 h-2 rounded-full bg-violet-400"></span>${project.status}</div>
      </div>
      <div class="relative min-h-[280px] sm:min-h-[340px] rounded-[2rem] border border-white/10 bg-[#111827] overflow-hidden flex items-center justify-center">
        <div class="absolute w-64 h-64 rounded-full bg-violet-600/20 blur-[90px]"></div>
        <div class="absolute w-44 h-44 rounded-full bg-blue-500/10 blur-[70px] bottom-0 right-0"></div>
        <div class="relative w-40 h-40 sm:w-48 sm:h-48 rounded-[2.5rem] border border-white/15 bg-white/[.06] shadow-2xl grid place-items-center">
          <i class="fa-solid ${project.icon} text-6xl sm:text-7xl text-violet-300"></i>
          <span class="absolute -bottom-4 rounded-full border border-white/10 bg-[#080D1A] px-4 py-2 text-[10px] font-extrabold tracking-[.18em] text-slate-300">PROJECT OVERVIEW</span>
        </div>
      </div>
    </div>
    <div class="mt-16 grid lg:grid-cols-[1.2fr_.8fr] gap-6">
      <section class="rounded-[1.8rem] border border-white/10 bg-[#111827] p-7 sm:p-9">
        <p class="text-xs font-extrabold tracking-[.2em] uppercase text-violet-400">01 / Overview</p>
        <h2 class="mt-4 text-2xl font-extrabold">About this project</h2>
        <p class="mt-5 text-sm leading-8 text-slate-300">${project.overview}</p>
        <div class="mt-8 rounded-2xl border border-violet-400/15 bg-violet-500/[.06] p-5"><p class="text-xs font-extrabold text-violet-300">Project note</p><p class="mt-2 text-sm leading-7 text-slate-400">${project.note}</p></div>
      </section>
      <section class="rounded-[1.8rem] border border-white/10 bg-[#111827] p-7 sm:p-9">
        <p class="text-xs font-extrabold tracking-[.2em] uppercase text-violet-400">02 / Project focus</p>
        <h2 class="mt-4 text-2xl font-extrabold">What it involves</h2>
        <ul class="mt-6 space-y-3">${list(project.focus)}</ul>
      </section>
    </div>
    <section class="mt-6 rounded-[1.8rem] border border-white/10 bg-[#111827] p-7 sm:p-9">
      <p class="text-xs font-extrabold tracking-[.2em] uppercase text-violet-400">03 / Tools & technologies</p>
      <h2 class="mt-4 text-2xl font-extrabold">Technology stack</h2>
      <div class="mt-6 flex flex-wrap gap-2">${tags(project.stack)}</div>
    </section>`;
  container.classList.add('visible');
});
