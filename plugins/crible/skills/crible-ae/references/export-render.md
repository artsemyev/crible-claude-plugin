# Render and export

Only render or export on explicit human request. Use `ae_render_mp4` for completed exports, standard MP4 by default. For QuickTime, alpha or a specific codec inspect `ae_render_options` and choose an exact matching `outputTemplate`. Use `requireAlpha=true` for transparency. Never claim a hidden or unavailable codec; ask for a matching preset when necessary. Never export automatically after edits. Report success only after the tool returns `completed` with a file path.
