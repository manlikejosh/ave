/**
 * A portfolio project — a piece of client work shown on the /work page.
 *
 * `media` is a list of photos and videos (served from /images/work/* and
 * /videos/work/*). Everything the portfolio needs about one project lives on
 * this model, so adding another project later is just one more
 * `new Project(...)` in siteContent.js.
 */

/** File extensions we treat as video rather than a still image. */
const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.mov', '.m4v']

/** True if `src` looks like a video file path. */
function isVideoPath(src) {
  const lower = src.toLowerCase()
  return VIDEO_EXTENSIONS.some((ext) => lower.endsWith(ext))
}

export class Project {
  /**
   * @param {Object} fields
   * @param {string} fields.title    - Project / client name.
   * @param {string} fields.category - Short label, e.g. "Brand campaign".
   * @param {string} fields.year     - Year or timeframe.
   * @param {string} fields.blurb    - Short description.
   * @param {Array<Object>} fields.media - Photos and videos, in display order.
   *   Each is `{ src, width, height, poster?, alt? }`. `width`/`height` are the
   *   real pixel dimensions — the page reserves space from them so the grid
   *   doesn't reflow as media loads. `poster` is the still shown for a video.
   */
  constructor({ title, category, year, blurb, media = [] }) {
    this.title = title
    this.category = category
    this.year = year
    this.blurb = blurb
    this.media = media.map((item) => ({
      type: isVideoPath(item.src) ? 'video' : 'image',
      poster: null,
      alt: null,
      ...item,
    }))
  }
}
