export default function Film() {
  return (
    <section id="film">
      <div className="wrap">
        <p className="sec-kicker">On film</p>
        <h2 className="sec-title">
          Reminders, vehicles and private notes, <em>on your phone.</em>
        </h2>
        <p className="sec-sub">
          A short tour of the iHabibi app: the reminder list, MOT and tax dates for each car, PIN-locked
          notes, and the plans that include more AI reminder calls.
        </p>
        <div className="player">
          <div className="player-screen player-video">
            <video
              controls
              muted
              loop
              playsInline
              preload="metadata"
              poster="/ihabibi-tour-poster.jpg"
              aria-label="Short tour of the iHabibi mobile app"
            >
              <source src="/ihabibi-tour.mp4" type="video/mp4" />
              <source src="/ihabibi-tour.webm" type="video/webm" />
            </video>
          </div>
          <div className="player-bar">
            <b>iHabibi — app tour</b>
            <span>0:27 · demo data</span>
          </div>
        </div>
        <p className="ph-label">Recorded from the iHabibi app with sample names and registrations</p>
      </div>
    </section>
  );
}
