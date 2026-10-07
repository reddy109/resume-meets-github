<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture
- Keep case-study content in shared typed project data and render each project at its own parameterized route, so portfolio links and detail pages stay consistent.
- Use the managed app-email sender for direct contact-form delivery once the project has a verified sender domain; until then, do not claim a message was sent.
