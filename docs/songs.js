// This week's set. Next week, replace this file and bump "build" in version.json.
// The page loads both with a cache-busting query, so a reload picks up the new week.
// Chords, Nashville numbers, and grips only — no lyrics.
//
// frets are G, B, high e. null mutes that string.
// Every diagram is drawn on frets 5–11 so the hand stays in one window.

export const week = {
  church: "Neuma West",
  when: "Sunday 20 December 2026",
  rehearsal: "8:00 AM",
  serviceTime: "10:30 AM",
  city: "Melbourne",
  items: [
    {
      type: "song",
      id: "hark",
      n: 1,
      short: "Hark",
      title: "Hark! The Herald Angels Sing",
      artist: "Charity Gayle",
      keyLabel: "F → G → Ab",
      bpm: 120,
      meter: "4/4",
      tags: ["Kids choir"],
      play: {
        dynamics:
          "Sit under the kids choir. Medium on the intro and the Eb–Bb turnaround, thinner in the verse, wider on each chorus. The move to G, then to Ab, each gets a notch louder. Leave the choir on top of the ending.",
        rhythm:
          "Straight 8ths, and let the top three strings ring. F#dim is a passing grip in the same window. On each ×, mute and stop.",
        delay: "One or two repeats, low in the mix, so the echo sits on the dotted 8th.",
      },
      parts: [
        {
          key: "F",
          change: false,
          shapes: [
            {
              name: "F",
              title: "F",
              frets: { G: 5, B: 6, e: 5 },
              covers: ["F", "F/A", "F/C"],
            },
            {
              name: "F5",
              title: "F5",
              frets: { G: 5, B: 6, e: null },
              covers: ["F5"],
              note: "Power chord. High e would be the 3rd, so it stays muted.",
            },
            {
              name: "Bb",
              title: "Bb",
              frets: { G: 7, B: 6, e: 6 },
              covers: ["Bb", "Bb/D"],
            },
            {
              name: "Gm",
              title: "Gm · Gm7",
              frets: { G: 7, B: 8, e: 6 },
              covers: ["Gm", "Gm/Bb", "Gm7"],
              note: "Gm7 uses this triad. The b7 is not in the grip.",
            },
            {
              name: "C",
              title: "C",
              frets: { G: 9, B: 8, e: 8 },
              covers: ["C", "C/Bb", "C/E"],
            },
            {
              name: "Csus",
              title: "Csus",
              frets: { G: 10, B: 8, e: 8 },
              covers: ["Csus"],
            },
            {
              name: "Eb",
              title: "Eb · Ebma9",
              frets: { G: 8, B: 8, e: 6 },
              covers: ["Eb", "Ebma9"],
              note: "Ebma9 uses this triad. The 7th and the 9th are not in the grip.",
            },
            {
              name: "F#dim",
              title: "F#dim",
              frets: { G: 5, B: 7, e: 5 },
              covers: ["F#dim"],
            },
          ],
          sections: [
            {
              name: "Intro",
              lines: [
                ["x", "Eb", "Bb/D", "x", "Eb", "Bb"],
                ["F", "Gm", "F/A", "Bb", "F/C", "C"],
              ],
            },
            {
              name: "Turnaround",
              lines: [["F", "Eb", "Bb", "F", "Eb", "Bb"]],
            },
            {
              name: "Verse",
              lines: [
                ["F5", "F5", "Csus"],
                ["F/A", "Bb", "Csus", "F/A", "Bb", "Csus"],
                ["Bb", "Gm", "F#dim", "Gm"],
                ["F/C", "C/Bb", "F/A", "Bb/D", "C/E", "F"],
                ["Bb", "Gm", "F#dim", "Gm"],
                ["F/A", "Gm/Bb", "F/C", "F/C", "C", "Ebma9", "x"],
              ],
            },
            {
              name: "Chorus 1",
              lines: [
                ["x", "F", "x", "Gm7", "x", "F/A", "Gm7", "F/A", "Csus"],
                ["F/A", "Bb", "F/C", "C", "x"],
              ],
            },
            {
              name: "Turnaround",
              lines: [["F", "Eb", "Bb", "F", "Eb", "Bb"]],
            },
            {
              name: "Chorus 2",
              lines: [
                ["x", "F", "x", "Gm7", "x", "F/A", "Gm7", "F/A", "Csus"],
                ["F/A", "Bb", "F/C", "C"],
              ],
            },
          ],
        },
        {
          key: "G",
          change: true,
          shapes: [
            {
              name: "G",
              title: "G",
              frets: { G: 7, B: 8, e: 7 },
              covers: ["G", "G/B", "G/D"],
            },
            {
              name: "Am",
              title: "Am · Am7",
              frets: { G: 9, B: 10, e: 8 },
              covers: ["Am", "Am/E", "Am7"],
              note: "Am7 uses this triad. The b7 is not in the grip.",
            },
            {
              name: "C",
              title: "C · Cma9",
              frets: { G: 9, B: 8, e: 8 },
              covers: ["C", "Cma9"],
              note: "Cma9 uses this triad. The 7th and the 9th are not in the grip.",
            },
            {
              name: "D",
              title: "D",
              frets: { G: 7, B: 7, e: 5 },
              covers: ["D"],
            },
            {
              name: "D(4)",
              title: "D(4)",
              frets: { G: 7, B: 8, e: 5 },
              covers: ["D(4)"],
              note: "Dsus4. R, 4, 5.",
            },
          ],
          sections: [
            {
              name: "Chorus 2 · into G",
              lines: [["G/B", "Am", "G", "Am/E", "G/D", "D"]],
            },
            {
              name: "Chorus 3",
              lines: [
                ["x", "G/B", "Cma9", "G/D", "D"],
                ["G", "Am7", "G/B", "C", "D(4)"],
                ["G/B", "Cma9", "G/D", "D"],
              ],
            },
          ],
        },
        {
          key: "Ab",
          change: true,
          shapes: [
            {
              name: "Ab",
              title: "Ab",
              frets: { G: 8, B: 9, e: 8 },
              covers: ["Ab", "Ab/C", "Ab/Eb"],
            },
            {
              name: "Bbm",
              title: "Bbm · Bbm7",
              frets: { G: 10, B: 11, e: 9 },
              covers: ["Bbm", "Bbm/F", "Bbm7"],
              note: "Bbm7 uses this triad. The b7 is not in the grip.",
            },
            {
              name: "Db",
              title: "Db",
              frets: { G: 10, B: 9, e: 9 },
              covers: ["Db", "Db/F"],
            },
            {
              name: "Eb",
              title: "Eb",
              frets: { G: 8, B: 8, e: 6 },
              covers: ["Eb", "Eb/G"],
            },
            {
              name: "Ebsus",
              title: "Ebsus",
              frets: { G: 8, B: 9, e: 6 },
              covers: ["Ebsus"],
            },
            {
              name: "Fm",
              title: "Fm7",
              frets: { G: 10, B: 9, e: 8 },
              covers: ["Fm7"],
              note: "Fm triad. The b7 is not in the grip.",
            },
            {
              name: "Gb",
              title: "Gb",
              frets: { G: 11, B: 11, e: 9 },
              covers: ["Gb", "Gb/Bb"],
            },
          ],
          sections: [
            {
              name: "Chorus 3 · into Ab",
              lines: [["Ab/C", "Bbm", "Ab", "Bbm/F", "Ab/Eb", "Eb"]],
            },
            {
              name: "Chorus 4",
              cue: "Repeat.",
              lines: [
                ["x", "Ab", "x", "Bbm7", "x", "Ab/C", "Bbm7", "Ab/C", "Ebsus"],
                ["Ab/C", "Db", "Ab/Eb", "Eb"],
                ["Fm7", "Eb/G", "Ab", "Bbm", "Ab/Eb", "Eb"],
              ],
            },
            {
              name: "Ending",
              lines: [
                ["Ab", "Gb", "Db/F"],
                ["Ab", "Ab/C", "Gb/Bb", "Gb", "Db/F", "Ab"],
              ],
            },
          ],
        },
      ],
    },
    {
      type: "song",
      id: "praised",
      n: 2,
      short: "Praised",
      title: "He Shall Be Praised",
      artist: "The Belonging Co",
      keyLabel: "G",
      bpm: 116,
      meter: "4/4",
      tags: ["Kids choir"],
      play: {
        dynamics:
          "Choir again. Verses stay small. The chorus can open up on the same grips. Bridge 1A is a clap groove, short and muted. Bridge 1B is the wider one.",
        rhythm:
          "Verses and chorus: weight on 1 and 3, light 8ths between. Bridge 1A: chuck the offbeats. Bridge 1B: let the slash and the sus ring.",
        delay: "Same dotted-8th slap as Hark, a touch slower. Keep it behind the vocal.",
      },
      parts: [
        {
          key: "G",
          change: false,
          shapes: [
            {
              name: "G",
              title: "G",
              frets: { G: 7, B: 8, e: 7 },
              covers: ["G", "G/B"],
            },
            {
              name: "C2",
              title: "C2",
              frets: { G: 9, B: 8, e: 8 },
              covers: ["C2"],
              note: "C triad: 3, 5, R. The 2 is not fretted. An open B would be the major 7, and the B string is already holding G, so that note is not added.",
            },
            {
              name: "Em7",
              title: "Em7",
              frets: { G: 9, B: 8, e: 7 },
              covers: ["Em7"],
              note: "Em triad: R, b3, 5. The b7 is not in the grip.",
            },
            {
              name: "D(4)",
              title: "D(4)",
              frets: { G: 7, B: 8, e: 5 },
              covers: ["D(4)"],
              note: "Dsus4. R, 4, 5.",
            },
            {
              name: "Am",
              title: "Am",
              frets: { G: 9, B: 10, e: 8 },
              covers: ["Am"],
            },
            {
              name: "Am7(4)",
              title: "Am7(4)",
              frets: { G: 7, B: 8, e: 5 },
              covers: ["Am7(4)"],
              note: "Same frets as D(4). From A they are 4, b7, R. No 3rd. The ivory root sits on the high e.",
            },
          ],
          sections: [
            {
              name: "Intro / turnaround / outro",
              cue: "Four bars of G. Last time, still G.",
              lines: [["G", "G", "G", "G"]],
            },
            {
              name: "Verse 1",
              lines: [
                ["G", "C2", "G"],
                ["Em7", "C2", "G"],
                ["G", "C2", "G"],
                ["Em7", "D(4)", "C2", "G"],
              ],
            },
            {
              name: "Chorus",
              lines: [
                ["C2", "Em7"],
                ["G", "D(4)"],
                ["C2", "Em7"],
                ["G", "D(4)"],
                ["C2", "G"],
                ["Em7", "D(4)"],
                ["C2", "D(4)", "Em7"],
                ["Em7", "G", "D(4)", "C2", "G"],
              ],
            },
            {
              name: "Verse 2",
              cue: "Same changes as verse 1. Chorus again if it is called, then the bridge.",
              lines: [
                ["G", "C2", "G"],
                ["Em7", "C2", "G"],
                ["G", "C2", "G"],
                ["Em7", "D(4)", "C2", "G"],
              ],
            },
            {
              name: "Bridge 1A",
              lines: [
                ["G", "Am", "G", "Am"],
                ["G", "Em7", "C2"],
                ["G", "Am", "G", "Am"],
                ["G", "Em7", "C2"],
              ],
            },
            {
              name: "Bridge 1B",
              lines: [
                ["G", "Am7(4)"],
                ["G/B", "Em7", "D(4)"],
                ["C2", "D(4)"],
                ["Em7", "G", "Em7", "D(4)", "C2"],
              ],
            },
          ],
        },
      ],
    },
    {
      type: "moment",
      id: "prayer",
      kicker: "Service",
      title: "Mid-worship prayer",
      detail: "After He Shall Be Praised, before In The Presence.",
    },
    {
      type: "song",
      id: "presence",
      n: 3,
      short: "Presence",
      title: "In The Presence Of The King",
      artist: "Charity Gayle",
      keyLabel: "G",
      bpm: 73,
      meter: "4/4",
      tags: ["Dance item"],
      play: {
        dynamics:
          "This is the dance. Pad the floor with long chords. Verses barely move. The chorus blooms a little. Bridge 1A builds on two chords, and 1B adds the walk. Swell at the end of the bridge, then let the tag settle.",
        rhythm:
          "Whole notes, or a slow down-up. High e tells these apart: Em7 is fret 7, C is fret 8, C2 is fret 10.",
        delay: "A delay this long piles up. One quiet repeat, and push it only on the bridge swell.",
      },
      parts: [
        {
          key: "G",
          change: false,
          shapes: [
            {
              name: "G",
              title: "G",
              frets: { G: 7, B: 8, e: 7 },
              covers: ["G", "G/B"],
            },
            {
              name: "Gsus",
              title: "Gsus",
              frets: { G: 7, B: 8, e: 8 },
              covers: ["Gsus"],
              note: "Gsus4. The 3rd is out and the 4 is on the high e.",
            },
            {
              name: "C",
              title: "C",
              frets: { G: 9, B: 8, e: 8 },
              covers: ["C", "C/D", "C/E"],
            },
            {
              name: "C2",
              title: "C2",
              frets: { G: 9, B: 8, e: 10 },
              covers: ["C2"],
              note: "Add9: 3, 5, 9. No root, so the bass plays C. High e is two frets above the plain C triad.",
            },
            {
              name: "D",
              title: "D",
              frets: { G: 7, B: 7, e: 5 },
              covers: ["D", "D/C", "D/E", "D/F#"],
            },
            {
              name: "D(4)",
              title: "Dsus · D(4)",
              frets: { G: 7, B: 8, e: 5 },
              covers: ["Dsus", "D(4)"],
              note: "Both symbols are Dsus4. R, 4, 5.",
            },
            {
              name: "Em7",
              title: "Em7",
              frets: { G: 9, B: 8, e: 7 },
              covers: ["Em7"],
              note: "Em triad: R, b3, 5. The b7 is not in the grip.",
            },
          ],
          sections: [
            {
              name: "Verse 1",
              lines: [
                ["G"],
                ["G/B", "C2", "Dsus", "D"],
                ["Em7", "G/B"],
                ["C2", "D(4)"],
                ["G", "Gsus"],
              ],
            },
            {
              name: "Verse 2",
              lines: [
                ["G"],
                ["G/B", "C2", "Dsus", "D"],
                ["Em7", "G/B"],
                ["C2", "D(4)"],
                ["G"],
              ],
            },
            {
              name: "Chorus",
              lines: [
                ["D/C", "C", "C/D", "D"],
                ["D/E", "Em7", "G/B"],
                ["D/C", "C", "C/D", "D"],
                ["D/E", "Em7", "D(4)"],
                ["G", "Gsus"],
              ],
            },
            {
              name: "Verse 3",
              cue: "The chorus is above if it is sung again before the tag.",
              lines: [
                ["G"],
                ["G/B", "C2", "D(4)"],
                ["Em7", "G/B"],
                ["C2", "D(4)"],
              ],
            },
            {
              name: "Tag",
              lines: [
                ["G", "Gsus"],
                ["Em7", "C2"],
              ],
            },
            {
              name: "Tag · 1st ending",
              cue: "To the instrumental.",
              lines: [["G/B", "D(4)"]],
            },
            {
              name: "Tag · 2nd ending",
              cue: "Last time.",
              lines: [["D(4)", "G"]],
            },
            {
              name: "Instrumental",
              lines: [["C2", "D(4)", "C2", "D(4)"]],
            },
            {
              name: "Bridge 1A",
              cue: "Four times through.",
              lines: [["C2", "D(4)"]],
            },
            {
              name: "Bridge 1B",
              lines: [
                ["C2", "Em7", "D(4)", "G/B"],
                ["C2", "Em7", "D(4)", "G/B"],
                ["C2", "Em7", "D(4)"],
                ["C/E", "D/F#"],
              ],
            },
          ],
        },
      ],
    },
    {
      type: "song",
      id: "noel",
      n: 4,
      short: "Noel",
      title: "Noel (He Is Born)",
      artist: "Tommee Profitt",
      keyLabel: "F → G",
      bpm: 64,
      meter: "3/4",
      tags: ["Final chorus to G"],
      play: {
        dynamics:
          "Soft verses, a little wider on the choruses. The final chorus is the lift: move to the G grips and stay there.",
        rhythm: "Waltz. Accent beat 1, and keep 2 and 3 lighter. In the verses, one strum per bar is enough.",
        delay:
          "Leave the delay off in the verses so the waltz stays clear. A light wash on the final chorus is enough. The chart prints 63; if the click is 63, set 714 ms.",
      },
      parts: [
        {
          key: "F",
          change: false,
          shapes: [
            {
              name: "F5",
              title: "F5",
              frets: { G: 5, B: 6, e: null },
              covers: ["F5", "F5/E"],
              note: "Power chord. High e would be the 3rd, so it stays muted.",
            },
            {
              name: "F",
              title: "F",
              frets: { G: 5, B: 6, e: 5 },
              covers: ["F", "F/A", "F/C"],
            },
            {
              name: "Bb",
              title: "Bb",
              frets: { G: 7, B: 6, e: 6 },
              covers: ["Bb", "Bb/D", "Bb/F"],
            },
            {
              name: "Bb2",
              title: "Bb2",
              frets: { G: 7, B: 6, e: 8 },
              covers: ["Bb2", "Bb2/D"],
              note: "Add9: 3, 5, 9. No root in the fingers.",
            },
            {
              name: "F2",
              title: "F2",
              frets: { G: 10, B: 8, e: 8 },
              covers: ["F2", "F2/A"],
              note: "R, 2, 5. No 3rd. Same frets as Csus.",
            },
            {
              name: "Csus",
              title: "Csus · C4",
              frets: { G: 10, B: 8, e: 8 },
              covers: ["Csus", "C4"],
              note: "Same frets as F2. From C they are 4, 5, R.",
            },
            {
              name: "C",
              title: "C",
              frets: { G: 9, B: 8, e: 8 },
              covers: ["C", "C/E", "C/Bb"],
            },
            {
              name: "Eb",
              title: "Eb",
              frets: { G: 8, B: 8, e: 6 },
              covers: ["Eb"],
            },
            {
              name: "Fma9",
              title: "Fma9",
              frets: { G: 9, B: 8, e: 8 },
              covers: ["Fma9", "Fma9/A"],
              note: "Fmaj9 color: 7, 9, 5. No root and no 3rd in the fingers. Same frets as C.",
            },
            {
              name: "Gm",
              title: "Gm7",
              frets: { G: 7, B: 8, e: 6 },
              covers: ["Gm7"],
              note: "Gm triad. The b7 is not in the grip.",
            },
            {
              name: "Dm",
              title: "Dm",
              frets: { G: 7, B: 6, e: 5 },
              covers: ["Dm"],
            },
            {
              name: "Am",
              title: "Am · Am7",
              frets: { G: 9, B: 10, e: 8 },
              covers: ["Am", "Am7/C"],
              note: "Am triad. On Am7/C the b7 is not in the grip.",
            },
            {
              name: "Bbma7",
              title: "Bbma7",
              frets: { G: 7, B: 6, e: 5 },
              covers: ["Bbma7"],
              note: "Maj7 shell: 3, 5, 7. No root. Same frets as Dm.",
            },
          ],
          sections: [
            {
              name: "Intro",
              cue: "Hold F5. The chart’s slashes are more of the same chord.",
              lines: [["F5"]],
            },
            {
              name: "Verse 1",
              lines: [
                ["F5", "F5/E", "Bb2/D", "F/C"],
                ["Bb2", "F2/A"],
                ["C4", "F"],
                ["F", "Fma9/A", "Bb2", "F/A"],
                ["Gm7", "F/A", "Csus", "F", "Bb/F"],
              ],
            },
            {
              name: "Chorus 1",
              lines: [
                ["F", "Fma9/A", "Bb", "F/A"],
                ["Dm", "F/C", "Bb", "C", "F"],
              ],
            },
            {
              name: "Interlude 1",
              lines: [["F", "Bb", "F", "Bb"]],
            },
            {
              name: "Verse 2",
              lines: [
                ["F", "C/E", "Bb", "F/A"],
                ["Bb", "F/A", "C", "F"],
                ["F", "Am", "Bb", "F/A"],
                ["Gm7", "F/A", "C", "F"],
              ],
            },
            {
              name: "Chorus 2",
              lines: [
                ["F", "Am", "Bb", "F/C", "C"],
                ["Dm", "Am7/C", "Bb", "C", "Bb"],
              ],
            },
            {
              name: "Interlude 2",
              lines: [["Bb", "C/Bb", "Bbma7", "C/Bb"]],
            },
            {
              name: "Chorus 3",
              lines: [
                ["F", "C", "Dm"],
                ["F/A", "Bb", "Dm", "C"],
                ["Dm", "Bb"],
                ["Eb", "Bb/D", "C"],
                ["F", "C", "Dm"],
                ["F/A", "Bb", "Bb/D", "C"],
                ["Dm", "Bb"],
                ["Csus", "C"],
              ],
            },
          ],
        },
        {
          key: "G",
          change: true,
          shapes: [
            {
              name: "G",
              title: "G",
              frets: { G: 7, B: 8, e: 7 },
              covers: ["G", "G/B"],
            },
            {
              name: "D",
              title: "D",
              frets: { G: 7, B: 7, e: 5 },
              covers: ["D", "D/C"],
            },
            {
              name: "Em",
              title: "Em",
              frets: { G: 9, B: 8, e: 7 },
              covers: ["Em"],
              note: "R, b3, 5. Same frets as Cma9 in this chorus. Read the intervals.",
            },
            {
              name: "C",
              title: "C",
              frets: { G: 9, B: 8, e: 8 },
              covers: ["C", "C/E"],
            },
            {
              name: "F",
              title: "F",
              frets: { G: 10, B: 10, e: 8 },
              covers: ["F"],
              note: "b7 of G. Plain F major, up with the other G grips.",
            },
            {
              name: "Cma9",
              title: "Cma9",
              frets: { G: 9, B: 8, e: 7 },
              covers: ["Cma9"],
              note: "Maj7 shell: 3, 5, 7. The 9 is not in the grip. Same frets as Em.",
            },
          ],
          sections: [
            {
              name: "Final chorus",
              cue: "Stay in this G window through the end.",
              lines: [
                ["G", "D", "Em", "G/B", "C", "Em", "D"],
                ["Em", "C"],
                ["F", "-", "C/E", "D"],
                ["G", "D", "Em", "G/B", "C", "C/E", "D"],
                ["Em", "C"],
                ["D", "D/C", "C", "Cma9"],
              ],
            },
          ],
        },
      ],
    },
    {
      type: "song",
      id: "hallelujah",
      n: 5,
      short: "Hallelujah",
      title: "Hallelujah Here Below",
      artist: "Elevation Worship",
      keyLabel: "G",
      bpm: 63,
      meter: "3/4",
      tags: [],
      play: {
        dynamics:
          "Quieter than Noel. Intro and verses are a hush. The chorus sustains a little more. The bridge lifts once, verse 4 drops back, and the last chorus can fill.",
        rhythm:
          "One strum a bar, or roll the three strings from G up to the high e. C2(no3) and Gsus are the same fingers, so read the dot labels.",
        delay: "One very quiet repeat, or play it dry. A long delay will blur the 3/4.",
      },
      parts: [
        {
          key: "G",
          change: false,
          shapes: [
            {
              name: "Em",
              title: "Em · Em7",
              frets: { G: 9, B: 8, e: 7 },
              covers: ["Em", "Em7"],
              note: "Em triad. Em7’s b7 is not in the grip.",
            },
            {
              name: "C",
              title: "C",
              frets: { G: 9, B: 8, e: 8 },
              covers: ["C", "C/E"],
            },
            {
              name: "G",
              title: "G",
              frets: { G: 7, B: 8, e: 7 },
              covers: ["G", "G/B"],
            },
            {
              name: "C2(no3)",
              title: "C2(no3)",
              frets: { G: 7, B: 8, e: 8 },
              covers: ["C2(no3)"],
              note: "R, 2, 5. No 3rd. Same frets as Gsus.",
            },
            {
              name: "D",
              title: "D",
              frets: { G: 7, B: 7, e: 5 },
              covers: ["D"],
            },
            {
              name: "Dsus",
              title: "Dsus",
              frets: { G: 7, B: 8, e: 5 },
              covers: ["Dsus"],
            },
            {
              name: "Am7",
              title: "Am7",
              frets: { G: 9, B: 10, e: 8 },
              covers: ["Am7"],
              note: "Am triad. The b7 is not in the grip.",
            },
            {
              name: "Gsus",
              title: "Gsus",
              frets: { G: 7, B: 8, e: 8 },
              covers: ["Gsus"],
              note: "5, R, 4. Same frets as C2(no3).",
            },
          ],
          sections: [
            {
              name: "Intro",
              cue: "Repeat.",
              lines: [
                ["Em", "C", "G"],
                ["Em", "C2(no3)", "G"],
              ],
            },
            {
              name: "Verse 1",
              lines: [
                ["Em7", "C2(no3)", "G"],
                ["Em7", "C2(no3)", "Dsus"],
                ["Em7", "C2(no3)", "G"],
                ["Em7", "D", "G"],
              ],
            },
            {
              name: "Verse 2",
              lines: [
                ["Em7", "C2(no3)", "G"],
                ["Em7", "C2(no3)", "Dsus"],
                ["Em7", "C2(no3)", "G"],
                ["Em7", "D", "G"],
              ],
            },
            {
              name: "Chorus",
              cue: "Last time, the chorus lands on C. That ending is written out at the bottom.",
              lines: [
                ["G/B", "C", "G", "D"],
                ["G/B", "C", "C/E", "D"],
                ["C", "G", "D"],
                ["G/B", "C", "C/E", "D"],
              ],
            },
            {
              name: "Turnaround",
              lines: [
                ["Em", "C", "G"],
                ["Em", "C2(no3)", "G"],
              ],
            },
            {
              name: "Verse 3",
              cue: "Back to the chorus.",
              lines: [
                ["Em7", "C2(no3)", "G"],
                ["Em7", "C2(no3)", "Dsus"],
                ["Em7", "C2(no3)", "G"],
                ["Em7", "D", "G"],
              ],
            },
            {
              name: "Bridge",
              cue: "1st ending returns to the bridge.",
              lines: [
                ["G", "Am7", "G/B"],
                ["Em", "D", "C"],
                ["G", "Am7", "G/B"],
                ["Em"],
                ["D", "G"],
              ],
            },
            {
              name: "Bridge · 2nd ending",
              cue: "Into verse 4.",
              lines: [["D", "G", "Gsus", "G"]],
            },
            {
              name: "Verse 4",
              cue: "Then the chorus.",
              lines: [
                ["Em7", "C2(no3)", "G"],
                ["Em7", "C2(no3)", "Dsus", "D"],
                ["Em7", "G/B"],
                ["C", "D", "G"],
                ["Gsus", "G", "Gsus"],
              ],
            },
            {
              name: "Final chorus",
              cue: "Land on C.",
              lines: [
                ["G/B", "C", "G", "D"],
                ["G/B", "C", "C/E", "D"],
                ["C", "G", "D"],
                ["G/B", "C", "C/E", "D"],
                ["C"],
              ],
            },
          ],
        },
      ],
    },
    {
      type: "moment",
      id: "message",
      kicker: "Service",
      title: "Message and altar call",
      detail: "The Joy is the ending song, after this.",
    },
    {
      type: "song",
      id: "joy",
      n: 6,
      short: "Joy",
      title: "The Joy / Joy to the World",
      artist: "The Belonging Co",
      keyLabel: "C",
      bpm: 132,
      meter: "4/4",
      tags: ["Ending song"],
      play: {
        dynamics:
          "Closer, after the message. Dropdown and breakdown: play almost nothing. All-in, the chorus, and the driving post-chorus: play. The C–D–F turnaround is the simple big moment.",
        rhythm:
          "The hook is C, Dm7, F2, straight 8ths on the top strings. The chorus can brighten into 16ths. On the plain C, D, and F, use the major triads with the kick. Gadd4 reaches back to fret 5; if that is late, play the G triad.",
        delay: "Short and tight. A couple of repeats when the groove is full. Off in the breakdown.",
      },
      parts: [
        {
          key: "C",
          change: false,
          shapes: [
            {
              name: "C",
              title: "C",
              frets: { G: 9, B: 8, e: 8 },
              covers: ["C", "C/E"],
            },
            {
              name: "Dm7",
              title: "Dm7",
              frets: { G: 7, B: 6, e: 8 },
              covers: ["Dm7"],
              note: "R, b3, b7. The 5th is not in the grip.",
            },
            {
              name: "Dm",
              title: "Dm",
              frets: { G: 7, B: 6, e: 5 },
              covers: ["Dm/C"],
              note: "Triad for Dm/C. The m7 grip is the other card.",
            },
            {
              name: "F2",
              title: "F2",
              frets: { G: 10, B: 8, e: 8 },
              covers: ["F2"],
              note: "R, 2, 5. No 3rd. Same frets as Csus4.",
            },
            {
              name: "F",
              title: "F",
              frets: { G: 10, B: 10, e: 8 },
              covers: ["F"],
              note: "Plain major, for the C–D–F turnaround and the post-chorus F. F2 is the other card.",
            },
            {
              name: "Csus4",
              title: "Csus4",
              frets: { G: 10, B: 8, e: 8 },
              covers: ["Csus4"],
              note: "4, 5, R. Same frets as F2.",
            },
            {
              name: "G",
              title: "G",
              frets: { G: 7, B: 8, e: 7 },
              covers: ["G", "G/B"],
            },
            {
              name: "Gsus4",
              title: "Gsus4",
              frets: { G: 7, B: 8, e: 8 },
              covers: ["Gsus4"],
              note: "5, R, 4. High e is one fret above the G triad.",
            },
            {
              name: "Gadd4",
              title: "Gadd4",
              frets: { G: 5, B: 8, e: 7 },
              covers: ["Gadd4"],
              note: "4, R, 3. No 5th. This is the reach back to fret 5. The G triad covers it if the stretch is late.",
            },
            {
              name: "Am",
              title: "Am7 · Am9",
              frets: { G: 9, B: 10, e: 8 },
              covers: ["Am7", "Am9"],
              note: "Am triad for both. The b7 and the 9 are not in the grip.",
            },
            {
              name: "D",
              title: "D",
              frets: { G: 7, B: 7, e: 5 },
              covers: ["D"],
              note: "Plain major triad for the C–D–F turnaround.",
            },
          ],
          sections: [
            {
              name: "Intro",
              cue: "Pads. Last bar builds.",
              lines: [["C", "Dm7", "F2"]],
            },
            {
              name: "Intro · all in",
              lines: [
                ["C", "Dm7", "F2"],
                ["C", "Dm7", "F2"],
              ],
            },
            {
              name: "Verse 1",
              cue: "Dropdown.",
              lines: [
                ["C"],
                ["Csus4", "C", "Dm/C", "C"],
                ["F2", "Gadd4", "C"],
                ["C"],
                ["C"],
                ["Gadd4"],
                ["C/E", "F2"],
                ["Gsus4", "G"],
              ],
            },
            {
              name: "Turnaround",
              cue: "All in. Play the hook.",
              lines: [["C", "Dm7", "F2"]],
            },
            {
              name: "Verse 2",
              cue: "Dropdown, with a groove.",
              lines: [
                ["C"],
                ["Csus4", "C", "Dm/C", "C"],
                ["F2", "Gadd4", "C"],
                ["C"],
                ["C"],
                ["Gadd4"],
                ["C/E", "F2", "Gsus4", "G"],
              ],
            },
            {
              name: "Chorus",
              cue: "Full groove.",
              lines: [
                ["C", "Dm7", "F2"],
                ["C", "Dm7", "F2"],
              ],
            },
            {
              name: "Post-chorus",
              lines: [
                ["Am7", "G"],
                ["C/E", "Dm7"],
              ],
            },
            {
              name: "Turnaround",
              cue: "Hook.",
              lines: [["C", "Dm7", "F2"]],
            },
            {
              name: "Turnaround",
              cue: "Hook again.",
              lines: [["C", "Dm7", "F2"]],
            },
            {
              name: "Bridge 1",
              cue: "Dropdown.",
              lines: [
                ["Gsus4", "G", "F2", "C"],
                ["Gsus4", "G", "F2", "C"],
              ],
            },
            {
              name: "Bridge 2",
              lines: [
                ["Gsus4", "G", "F2", "C"],
                ["Gsus4", "G", "F2", "C"],
              ],
            },
            {
              name: "Bridge 1",
              cue: "Fill more.",
              lines: [
                ["Gsus4", "G", "F2", "C"],
                ["Gsus4", "G", "F2", "C"],
              ],
            },
            {
              name: "Bridge 2",
              cue: "Busier. The last two bars build, and this one ends on F2.",
              lines: [
                ["Gsus4", "G", "F2", "C/E"],
                ["Gsus4", "G", "F2"],
              ],
            },
            {
              name: "Verse 3",
              cue: "Breakdown. The last four bars pick up, and the last bar builds.",
              lines: [
                ["C"],
                ["Csus4", "C", "Dm/C", "C"],
                ["F2", "Gadd4", "Am9"],
                ["C"],
                ["C", "C/E"],
                ["Gadd4", "G/B"],
                ["C/E", "F2"],
                ["Gsus4", "G"],
              ],
            },
            {
              name: "Turnaround",
              cue: "Lay out. The chart writes no guitar chord over the synth line.",
              lines: [],
            },
            {
              name: "Turnaround",
              cue: "Bass and kick in. Plain major triads.",
              lines: [["C", "D", "F"]],
            },
            {
              name: "Turnaround",
              cue: "All in.",
              lines: [["C", "Dm7", "F2"]],
            },
            {
              name: "Turnaround",
              cue: "Hook.",
              lines: [["C", "Dm7", "F2"]],
            },
            {
              name: "Chorus",
              cue: "Full groove.",
              lines: [
                ["C", "Dm7", "F2"],
                ["C", "Dm7", "F2"],
              ],
            },
            {
              name: "Post-chorus",
              lines: [
                ["Am7", "G"],
                ["C/E", "Dm7"],
              ],
            },
            {
              name: "Post-chorus",
              lines: [
                ["Am7", "G"],
                ["C/E", "Dm7"],
              ],
            },
            {
              name: "Post-chorus · driving",
              cue: "Hits.",
              lines: [
                ["Am7", "G/B"],
                ["C/E", "F", "C/E", "Dm7"],
              ],
            },
            {
              name: "Hook",
              cue: "Into the outro.",
              lines: [["C"], ["Dm7"]],
            },
            {
              name: "Outro",
              cue: "Hook, twice.",
              lines: [
                ["C", "Dm7", "F2"],
                ["C", "Dm7", "F2"],
              ],
            },
            {
              name: "Ending",
              cue: "Land and let it ring.",
              lines: [["C"]],
            },
          ],
        },
      ],
    },
  ],
};
