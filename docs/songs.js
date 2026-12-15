// This week's set. Next week, replace this file and bump "build" in version.json.
// The page loads both with a cache-busting query, so a reload picks up the new week.
// Hark is timed to the rehearsal track. Full and simplified chords share the same words.
// The other songs stay chords-only.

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
        dynamics: "Sit under the kids choir. Medium on the intro and the Eb–Bb turnaround, thinner in the verse, wider on each chorus. The move to G, then to Ab, each gets a notch louder. Leave the choir on top of the ending.",
        rhythm: "Straight 8ths. On each ×, mute and stop.",
        delay: "One or two repeats, low in the mix, so the echo sits on the dotted 8th.",
      },
      parts: [
        {
          key: "F",
          change: false,
          sections: [
            {
              name: "Intro",
              time: "0:04",
              bars: "3–8",
              cue: "Bars 1–2 are a pad and count-in. The chart starts at bar 3.",
              sheet: [
                {
                  label: "bars 3–8",
                  boxes: {
                    full: [
                      ["×", "F"],
                      ["Eb", "Bb/D"],
                      ["×", "F"],
                      ["Eb", "Bb"],
                      ["F", "Gm", "F/A", "Bb"],
                      ["F/C", "C"],
                    ],
                    simple: [
                      ["×", "F"],
                      ["Eb", "Bb"],
                      ["×", "F"],
                      ["Eb", "Bb"],
                      ["F", "Gm", "F", "Bb"],
                      ["F", "C"],
                    ],
                  },
                },
              ],
            },
            {
              name: "Turnaround",
              time: "0:16",
              bars: "9–12",
              cue: "Hark is a pick-up on beat 4 of the last bar.",
              sheet: [
                {
                  label: "bars 9–12",
                  boxes: {
                    full: [
                      ["F"],
                      ["Eb", "Bb/D"],
                      ["F"],
                      ["Eb", "Bb/D"],
                    ],
                    simple: [
                      ["F"],
                      ["Eb", "Bb"],
                      ["F"],
                      ["Eb", "Bb"],
                    ],
                  },
                },
              ],
            },
            {
              name: "Verse 1",
              time: "0:24",
              bars: "13–34",
              sheet: [
                {
                  label: "bars 13–14",
                  full: [
                    ["Bb/D", "Hark"],
                    ["F5", "the her-ald an-"],
                    "|",
                    ["", "gels sing"],
                  ],
                  simple: [
                    ["Bb", "Hark"],
                    ["F", "the her-ald an-"],
                    "|",
                    ["", "gels sing"],
                  ],
                },
                {
                  label: "bars 15–16",
                  full: [
                    ["", "Glo-ry to the new-"],
                    "|",
                    ["", "born King"],
                  ],
                  simple: [
                    ["", "Glo-ry to the new-"],
                    "|",
                    ["", "born King"],
                  ],
                  aside: {
                    full: "F5 keeps ringing.",
                    simple: "F keeps ringing.",
                  },
                },
                {
                  label: "bars 17–18",
                  full: [
                    ["", "Peace on earth and mer-"],
                    "|",
                    ["", "cy mild"],
                  ],
                  simple: [
                    ["", "Peace on earth and mer-"],
                    "|",
                    ["", "cy mild"],
                  ],
                  aside: {
                    full: "F5.",
                    simple: "F.",
                  },
                },
                {
                  label: "bars 19–20",
                  full: [
                    ["", "God"],
                    ["Csus", "and sin-ners re-"],
                    "|",
                    ["", "con-ciled"],
                  ],
                  simple: [
                    ["", "God"],
                    ["C", "and sin-ners re-"],
                    "|",
                    ["", "con-ciled"],
                  ],
                  aside: {
                    full: "Csus both bars. It may resolve to C on beat 3 of the second bar.",
                    simple: "C both bars.",
                  },
                },
                {
                  label: "bars 21–22",
                  full: [
                    ["Csus", "Joy-"],
                    ["F/A", "ful all"],
                    ["Bb", "ye na-"],
                    "|",
                    ["Csus", "tions rise"],
                  ],
                  simple: [
                    ["C", "Joy-"],
                    ["F", "ful all"],
                    ["Bb", "ye na-"],
                    "|",
                    ["C", "tions rise"],
                  ],
                },
                {
                  label: "bars 23–24",
                  full: [
                    ["", "Join"],
                    ["F/A", "the tri-"],
                    ["Bb", "umph of"],
                    "|",
                    ["Csus", "the skies"],
                  ],
                  simple: [
                    ["", "Join"],
                    ["F", "the tri-"],
                    ["Bb", "umph of"],
                    "|",
                    ["C", "the skies"],
                  ],
                },
                {
                  label: "bars 25–26",
                  full: [
                    ["Csus", "With"],
                    ["Bb", "an-gel-ic hosts"],
                    "|",
                    ["Gm", "pro-"],
                    ["F#dim", "claim"],
                    ["Gm", ""],
                  ],
                  simple: [
                    ["C", "With"],
                    ["Bb", "an-gel-ic hosts"],
                    "|",
                    ["Gm", "pro-claim"],
                  ],
                },
                {
                  label: "bars 27–28",
                  full: [
                    ["", "Christ"],
                    ["F/C", "is"],
                    ["C/Bb", "born"],
                    ["F/A", "in"],
                    ["Bb/D", "Beth-"],
                    "|",
                    ["", "le-"],
                    ["C/E", "hem"],
                    ["F", ""],
                  ],
                  simple: [
                    ["", "Christ"],
                    ["F", "is"],
                    ["C", "born"],
                    ["F", "in"],
                    ["Bb", "Beth-"],
                    "|",
                    ["", "le-"],
                    ["C", "hem"],
                    ["F", ""],
                  ],
                },
                {
                  note: "Hark / Glory repeat",
                },
                {
                  label: "bars 29–30",
                  full: [
                    ["F", "Hark"],
                    ["Bb", "the her-ald an-"],
                    "|",
                    ["Gm", "gels sing"],
                    ["F#dim", ""],
                  ],
                  simple: [
                    ["F", "Hark"],
                    ["Bb", "the her-ald an-"],
                    "|",
                    ["Gm", "gels sing"],
                  ],
                },
                {
                  label: "bars 31–32",
                  full: [
                    ["Gm", "Glo-"],
                    ["F/A", "ry"],
                    ["Gm/Bb", "to the"],
                    ["F/C", "new-"],
                    "|",
                    ["", "born"],
                    ["F/C", "King"],
                    ["C", ""],
                  ],
                  simple: [
                    ["Gm", "Glo-"],
                    ["F", "ry"],
                    ["Gm", "to the"],
                    ["F", "new-"],
                    "|",
                    ["", "born King"],
                    ["C", ""],
                  ],
                },
                {
                  label: "bars 33–34 · vamp",
                  boxes: {
                    full: [
                      ["Ebma9"],
                      ["×"],
                    ],
                    simple: [
                      ["Eb"],
                      ["×"],
                    ],
                  },
                  aside: "Stop. The track counts 1 2 3 4 over this bar.",
                },
              ],
            },
            {
              name: "Chorus 1",
              time: "1:08",
              bars: "35–46",
              cue: "Six-bar refrain, played twice.",
              sheet: [
                {
                  label: "bar 35",
                  hit: "before",
                  full: [
                    ["F", "Glo-"],
                  ],
                  simple: [
                    ["F", "Glo-"],
                  ],
                },
                {
                  label: "bar 36",
                  hit: "before",
                  full: [
                    ["Gm7", "-o-"],
                  ],
                  simple: [
                    ["Gm", "-o-"],
                  ],
                },
                {
                  label: "bar 37",
                  hit: "before",
                  full: [
                    ["F/A", "-o-"],
                  ],
                  simple: [
                    ["F", "-o-"],
                  ],
                },
                {
                  label: "bar 38",
                  full: [
                    ["Gm7", "-o-"],
                    ["F/A", "ri-"],
                    ["Csus", "a"],
                  ],
                  simple: [
                    ["Gm", "-o-"],
                    ["F", "ri-"],
                    ["C", "a"],
                  ],
                },
                {
                  label: "bar 39",
                  full: [
                    ["F/A", "in ex-"],
                    ["Bb", "cel-sis"],
                  ],
                  simple: [
                    ["F", "in ex-"],
                    ["Bb", "cel-sis"],
                  ],
                },
                {
                  label: "bar 40",
                  hit: "after",
                  full: [
                    ["F/C", "De-"],
                    ["C", "o"],
                  ],
                  simple: [
                    ["F", "De-"],
                    ["C", "o"],
                  ],
                },
                {
                  note: "Bars 41–46: same again.",
                },
              ],
            },
            {
              name: "Turnaround",
              time: "1:32",
              bars: "47–50",
              cue: "Hail is a pick-up on beat 4 of the last bar.",
              sheet: [
                {
                  label: "bars 47–50",
                  boxes: {
                    full: [
                      ["F"],
                      ["Eb", "Bb/D"],
                      ["F"],
                      ["Eb", "Bb/D"],
                    ],
                    simple: [
                      ["F"],
                      ["Eb", "Bb"],
                      ["F"],
                      ["Eb", "Bb"],
                    ],
                  },
                },
              ],
            },
            {
              name: "Verse 2",
              time: "1:40",
              bars: "51–72",
              sheet: [
                {
                  label: "bars 51–52",
                  full: [
                    ["Bb/D", "Hail"],
                    ["F5", "the heav'n-born Prince"],
                    "|",
                    ["", "of Peace"],
                  ],
                  simple: [
                    ["Bb", "Hail"],
                    ["F", "the heav'n-born Prince"],
                    "|",
                    ["", "of Peace"],
                  ],
                },
                {
                  label: "bars 53–54",
                  full: [
                    ["", "Hail the Son of right-"],
                    "|",
                    ["", "eous-ness"],
                  ],
                  simple: [
                    ["", "Hail the Son of right-"],
                    "|",
                    ["", "eous-ness"],
                  ],
                  aside: {
                    full: "F5 keeps ringing.",
                    simple: "F keeps ringing.",
                  },
                },
                {
                  label: "bars 55–56",
                  full: [
                    ["", "Light and life to all"],
                    "|",
                    ["", "He brings"],
                  ],
                  simple: [
                    ["", "Light and life to all"],
                    "|",
                    ["", "He brings"],
                  ],
                  aside: "Bb on beats 3–4 of bar 56.",
                },
                {
                  label: "bars 57–58",
                  full: [
                    ["", "Ris-"],
                    ["Csus", "en with heal- ing"],
                    "|",
                    ["", "in His wings"],
                  ],
                  simple: [
                    ["", "Ris-"],
                    ["C", "en with heal- ing"],
                    "|",
                    ["", "in His wings"],
                  ],
                },
                {
                  label: "bars 59–60",
                  full: [
                    ["Csus", "Mild"],
                    ["F/A", "He lays"],
                    ["Bb", "His glo-"],
                    "|",
                    ["Csus", "ry by"],
                  ],
                  simple: [
                    ["C", "Mild"],
                    ["F", "He lays"],
                    ["Bb", "His glo-"],
                    "|",
                    ["C", "ry by"],
                  ],
                },
                {
                  label: "bars 61–62",
                  full: [
                    ["", "Born"],
                    ["F/A", "that man"],
                    ["Bb", "no more"],
                    "|",
                    ["Csus", "may die"],
                  ],
                  simple: [
                    ["", "Born"],
                    ["F", "that man"],
                    ["Bb", "no more"],
                    "|",
                    ["C", "may die"],
                  ],
                },
                {
                  label: "bars 63–64",
                  full: [
                    ["Csus", "Born"],
                    ["Bb", "to raise the sons"],
                    "|",
                    ["Gm", "of earth"],
                    ["F#dim", ""],
                    ["Gm", ""],
                  ],
                  simple: [
                    ["C", "Born"],
                    ["Bb", "to raise the sons"],
                    "|",
                    ["Gm", "of earth"],
                  ],
                },
                {
                  label: "bars 65–66",
                  full: [
                    ["", "Born"],
                    ["F/C", "to"],
                    ["C/Bb", "give"],
                    ["F/A", "them"],
                    ["Bb/D", "sec-"],
                    "|",
                    ["", "ond"],
                    ["C/E", "birth"],
                    ["F", ""],
                  ],
                  simple: [
                    ["", "Born"],
                    ["F", "to"],
                    ["C", "give"],
                    ["F", "them"],
                    ["Bb", "sec-"],
                    "|",
                    ["", "ond"],
                    ["C", "birth"],
                    ["F", ""],
                  ],
                },
                {
                  note: "Hark / Glory repeat",
                },
                {
                  label: "bars 67–68",
                  full: [
                    ["F", "Hark"],
                    ["Bb", "the her-ald an-"],
                    "|",
                    ["Gm", "gels sing"],
                    ["F#dim", ""],
                  ],
                  simple: [
                    ["F", "Hark"],
                    ["Bb", "the her-ald an-"],
                    "|",
                    ["Gm", "gels sing"],
                  ],
                },
                {
                  label: "bars 69–70",
                  full: [
                    ["Gm", "Glo-"],
                    ["F/A", "ry"],
                    ["Gm/Bb", "to the"],
                    ["F/C", "new-"],
                    "|",
                    ["", "born"],
                    ["F/C", "King"],
                    ["C", ""],
                  ],
                  simple: [
                    ["Gm", "Glo-"],
                    ["F", "ry"],
                    ["Gm", "to the"],
                    ["F", "new-"],
                    "|",
                    ["", "born King"],
                    ["C", ""],
                  ],
                },
                {
                  label: "bars 71–72 · vamp",
                  boxes: {
                    full: [
                      ["Ebma9"],
                      ["×"],
                    ],
                    simple: [
                      ["Eb"],
                      ["×"],
                    ],
                  },
                  aside: "Stop, and count.",
                },
              ],
            },
            {
              name: "Chorus 2",
              time: "2:24",
              bars: "73–84",
              cue: "Same refrain as Chorus 1, twice.",
              sheet: [
                {
                  label: "bar 73",
                  hit: "before",
                  full: [
                    ["F", "Glo-"],
                  ],
                  simple: [
                    ["F", "Glo-"],
                  ],
                },
                {
                  label: "bar 74",
                  hit: "before",
                  full: [
                    ["Gm7", "-o-"],
                  ],
                  simple: [
                    ["Gm", "-o-"],
                  ],
                },
                {
                  label: "bar 75",
                  hit: "before",
                  full: [
                    ["F/A", "-o-"],
                  ],
                  simple: [
                    ["F", "-o-"],
                  ],
                },
                {
                  label: "bar 76",
                  full: [
                    ["Gm7", "-o-"],
                    ["F/A", "ri-"],
                    ["Csus", "a"],
                  ],
                  simple: [
                    ["Gm", "-o-"],
                    ["F", "ri-"],
                    ["C", "a"],
                  ],
                },
                {
                  label: "bar 77",
                  full: [
                    ["F/A", "in ex-"],
                    ["Bb", "cel-sis"],
                  ],
                  simple: [
                    ["F", "in ex-"],
                    ["Bb", "cel-sis"],
                  ],
                },
                {
                  label: "bar 78",
                  hit: "after",
                  full: [
                    ["F/C", "De-"],
                    ["C", "o"],
                  ],
                  simple: [
                    ["F", "De-"],
                    ["C", "o"],
                  ],
                },
                {
                  note: "Bars 79–84: same again.",
                },
              ],
            },
          ],
        },
        {
          key: "G",
          change: true,
          sections: [
            {
              name: "Key change to G",
              time: "2:48",
              bars: "85–86",
              cue: "Tag. Vocal ooh, no lyrics.",
              sheet: [
                {
                  label: "bars 85–86",
                  boxes: {
                    full: [
                      ["G/B", "Am", "G", "Am/E"],
                      ["G/D", "D"],
                    ],
                    simple: [
                      ["G", "Am", "G", "Am"],
                      ["G", "D"],
                    ],
                  },
                },
              ],
            },
            {
              name: "Chorus 3",
              time: "2:52",
              bars: "87–98",
              cue: "Two 6-bar refrains. The second is the same chords.",
              sheet: [
                {
                  label: "bar 87",
                  full: [
                    ["G", "Glo-"],
                  ],
                  simple: [
                    ["G", "Glo-"],
                  ],
                },
                {
                  label: "bar 88",
                  full: [
                    ["Am7", "-o-"],
                  ],
                  simple: [
                    ["Am", "-o-"],
                  ],
                },
                {
                  label: "bar 89",
                  full: [
                    ["G/B", "-o-"],
                    ["C", "ri-"],
                  ],
                  simple: [
                    ["G", "-o-"],
                    ["C", "ri-"],
                  ],
                },
                {
                  label: "bar 90",
                  full: [
                    ["D(4)", "a…"],
                    ["D", ""],
                  ],
                  simple: [
                    ["D", "a…"],
                  ],
                },
                {
                  label: "bar 91",
                  full: [
                    ["G/B", "in ex-"],
                    ["Cma9", "cel-sis"],
                  ],
                  simple: [
                    ["G", "in ex-"],
                    ["C", "cel-sis"],
                  ],
                },
                {
                  label: "bar 92",
                  full: [
                    ["G/D", "De-"],
                    ["D", "o"],
                  ],
                  simple: [
                    ["G", "De-"],
                    ["D", "o"],
                  ],
                },
                {
                  note: "Bars 93–98: same again. Bar 93 matches 87, through bar 98 matching 92.",
                },
              ],
            },
          ],
        },
        {
          key: "Ab",
          change: true,
          sections: [
            {
              name: "Key change to Ab",
              time: "3:16",
              bars: "99–100",
              cue: "Tag.",
              sheet: [
                {
                  label: "bars 99–100",
                  boxes: {
                    full: [
                      ["Ab/C", "Bbm", "Ab", "Bbm/F"],
                      ["Ab/Eb", "Eb"],
                    ],
                    simple: [
                      ["Ab", "Bbm", "Ab", "Bbm"],
                      ["Ab", "Eb"],
                    ],
                  },
                },
              ],
            },
            {
              name: "Chorus 4",
              time: "3:20",
              bars: "101–106",
              sheet: [
                {
                  label: "bar 101",
                  hit: "before",
                  full: [
                    ["Ab", "Glo-"],
                  ],
                  simple: [
                    ["Ab", "Glo-"],
                  ],
                },
                {
                  label: "bar 102",
                  hit: "before",
                  full: [
                    ["Bbm7", "-o-"],
                  ],
                  simple: [
                    ["Bbm", "-o-"],
                  ],
                },
                {
                  label: "bar 103",
                  hit: "before",
                  full: [
                    ["Ab/C", "-o-"],
                  ],
                  simple: [
                    ["Ab", "-o-"],
                  ],
                },
                {
                  label: "bar 104",
                  full: [
                    ["Bbm7", "-o-"],
                    ["Ab/C", "ri-"],
                    ["Ebsus", "a"],
                  ],
                  simple: [
                    ["Bbm", "-o-"],
                    ["Ab", "ri-"],
                    ["Eb", "a"],
                  ],
                },
                {
                  label: "bar 105",
                  full: [
                    ["Ab/C", "in ex-"],
                    ["Db", "cel-sis"],
                  ],
                  simple: [
                    ["Ab", "in ex-"],
                    ["Db", "cel-sis"],
                  ],
                },
                {
                  label: "bar 106",
                  full: [
                    ["Ab/Eb", "De-"],
                    ["Eb", "o"],
                  ],
                  simple: [
                    ["Ab", "De-"],
                    ["Eb", "o"],
                  ],
                },
              ],
            },
            {
              name: "Last-time tag",
              time: "3:32",
              bars: "107–111",
              cue: "In excelsis Deo echo. Outro cue on the track at bar 111.",
              sheet: [
                {
                  label: "bars 107–108",
                  boxes: {
                    full: [
                      ["Fm7", "Eb/G"],
                      ["Ab", "Bbm"],
                    ],
                    simple: [
                      ["Fm", "Eb"],
                      ["Ab", "Bbm"],
                    ],
                  },
                },
                {
                  label: "bars 109–111",
                  boxes: {
                    full: [
                      ["Fm7", "Eb/G", "Ab", "Bbm"],
                      ["Ab/Eb"],
                      ["Eb"],
                    ],
                    simple: [
                      ["Fm", "Eb", "Ab", "Bbm"],
                      ["Ab"],
                      ["Eb"],
                    ],
                  },
                },
              ],
            },
            {
              name: "Ending",
              time: "3:42",
              bars: "112–120",
              cue: "Slow down.",
              sheet: [
                {
                  label: "bars 112–120",
                  boxes: {
                    full: [
                      ["Ab"],
                      ["Gb", "Db/F"],
                      ["Ab", "Ab/C", "Gb/Bb"],
                      ["Gb", "Db/F"],
                      ["Ab"],
                    ],
                    simple: [
                      ["Ab"],
                      ["Gb", "Db"],
                      ["Ab", "Gb"],
                      ["Gb", "Db"],
                      ["Ab"],
                    ],
                  },
                  aside: "Hold the last Ab and let it ring.",
                },
              ],
            },
          ],
        },
      ],
      note: "Chords re-timed from the rehearsal track (1 bar = 2 s). Chords change every 1–2 bars, not every line.",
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
        dynamics: "Choir again. Verses stay small. The chorus can open up on the same chords. Bridge 1A is a clap groove, short and muted. Bridge 1B is the wider one.",
        rhythm: "Verses and chorus: weight on 1 and 3, light 8ths between. Bridge 1A: chuck the offbeats. Bridge 1B: let the slash and the sus ring.",
        delay: "Same dotted-8th slap as Hark, a touch slower. Keep it behind the vocal.",
      },
      parts: [
        {
          key: "G",
          change: false,
          sections: [
            {
              name: "Intro / turnaround / outro",
              cue: "Four bars of G. Last time, still G.",
              lines: [
                ["G", "G", "G", "G"],
              ],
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
        dynamics: "This is the dance. Pad the floor with long chords. Verses barely move. The chorus blooms a little. Bridge 1A builds on two chords, and 1B adds the walk. Swell at the end of the bridge, then let the tag settle.",
        rhythm: "Whole notes, or a slow down-up.",
        delay: "A delay this long piles up. One quiet repeat, and push it only on the bridge swell.",
      },
      parts: [
        {
          key: "G",
          change: false,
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
              lines: [
                ["G/B", "D(4)"],
              ],
            },
            {
              name: "Tag · 2nd ending",
              cue: "Last time.",
              lines: [
                ["D(4)", "G"],
              ],
            },
            {
              name: "Instrumental",
              lines: [
                ["C2", "D(4)", "C2", "D(4)"],
              ],
            },
            {
              name: "Bridge 1A",
              cue: "Four times through.",
              lines: [
                ["C2", "D(4)"],
              ],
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
        dynamics: "Soft verses, a little wider on the choruses. The final chorus is the lift: move to G and stay there.",
        rhythm: "Waltz. Accent beat 1, and keep 2 and 3 lighter. In the verses, one strum per bar is enough.",
        delay: "Leave the delay off in the verses so the waltz stays clear. A light wash on the final chorus is enough. The chart prints 63; if the click is 63, set 714 ms.",
      },
      parts: [
        {
          key: "F",
          change: false,
          sections: [
            {
              name: "Intro",
              cue: "Hold F5. The chart’s slashes are more of the same chord.",
              lines: [
                ["F5"],
              ],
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
              lines: [
                ["F", "Bb", "F", "Bb"],
              ],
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
              lines: [
                ["Bb", "C/Bb", "Bbma7", "C/Bb"],
              ],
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
        dynamics: "Quieter than Noel. Intro and verses are a hush. The chorus sustains a little more. The bridge lifts once, verse 4 drops back, and the last chorus can fill.",
        rhythm: "One strum a bar.",
        delay: "One very quiet repeat, or play it dry. A long delay will blur the 3/4.",
      },
      parts: [
        {
          key: "G",
          change: false,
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
              lines: [
                ["D", "G", "Gsus", "G"],
              ],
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
        dynamics: "Closer, after the message. Dropdown and breakdown: play almost nothing. All-in, the chorus, and the driving post-chorus: play. The C–D–F turnaround is the simple big moment.",
        rhythm: "The hook is C, Dm7, F2, straight 8ths. The chorus can brighten into 16ths.",
        delay: "Short and tight. A couple of repeats when the groove is full. Off in the breakdown.",
      },
      parts: [
        {
          key: "C",
          change: false,
          sections: [
            {
              name: "Intro",
              cue: "Pads. Last bar builds.",
              lines: [
                ["C", "Dm7", "F2"],
              ],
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
              lines: [
                ["C", "Dm7", "F2"],
              ],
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
              lines: [
                ["C", "Dm7", "F2"],
              ],
            },
            {
              name: "Turnaround",
              cue: "Hook again.",
              lines: [
                ["C", "Dm7", "F2"],
              ],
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
              cue: "Bass and kick in. Plain major chords.",
              lines: [
                ["C", "D", "F"],
              ],
            },
            {
              name: "Turnaround",
              cue: "All in.",
              lines: [
                ["C", "Dm7", "F2"],
              ],
            },
            {
              name: "Turnaround",
              cue: "Hook.",
              lines: [
                ["C", "Dm7", "F2"],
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
              lines: [
                ["C"],
                ["Dm7"],
              ],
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
              lines: [
                ["C"],
              ],
            },
          ],
        },
      ],
    },
  ],
};
