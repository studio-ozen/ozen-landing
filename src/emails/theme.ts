// Shared styles for HTML emails. Email clients ignore <style> blocks and web fonts,
// so these are applied inline. Colors match the tokens in src/styles/global.css.
export const c = {
	brand50: '#ebf7ff',
	brand100: '#cceaff',
	brand600: '#005a9c',
	brand900: '#002d4d',
	accent50: '#fdebdd',
	accent500: '#f47b25',
	accent800: '#a3480e',
	muted: '#5b6b7a',
	surface: '#f5f8fb',
	line: '#e5eaef',
};

export const font = "'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";

export const s = {
	label: `margin:0 0 4px;font-family:${font};font-size:11px;line-height:16px;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;color:${c.brand600};`,
	value: `margin:0;font-family:${font};font-size:16px;line-height:24px;font-weight:600;color:${c.brand900};`,
	h1: `margin:16px 0 0;font-family:${font};font-size:26px;line-height:32px;font-weight:700;letter-spacing:-0.5px;color:${c.brand900};`,
	p: `margin:0;font-family:${font};font-size:16px;line-height:26px;color:${c.muted};`,
	tag: `display:inline-block;padding:4px 12px;border-radius:999px;background:${c.accent50};font-family:${font};font-size:13px;line-height:16px;font-weight:600;color:${c.accent800};`,
	quote: `margin-top:8px;padding:16px 20px;background:${c.surface};border-left:3px solid ${c.accent500};border-radius:12px;font-family:${font};font-size:15px;line-height:24px;color:${c.brand900};white-space:pre-wrap;`,
	button: `display:inline-block;padding:12px 24px;border-radius:999px;background:${c.accent500};font-family:${font};font-size:15px;line-height:15px;font-weight:600;color:${c.brand900};text-decoration:none;`,
	link: `color:${c.brand600};text-decoration:none;font-weight:600;`,
};
