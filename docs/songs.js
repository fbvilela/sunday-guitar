// This week's set. Next week, replace this file and bump "build" in version.json.
// The page loads both with a cache-busting query, so a reload picks up the new week.
// Hark carries the public-domain text with chords above the words.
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
              cue: "Twice.",
              lines: [
                ["x", "Eb", "Bb/D", "x", "Eb", "Bb"],
                ["F", "Gm", "F/A", "Bb", "F/C", "C"],
              ],
            },
            {
              name: "Turnaround",
              lines: [
                ["F", "Eb", "Bb", "F", "Eb", "Bb"],
              ],
            },
            {
              name: "Verse 1",
              lyrics: [
                [
                  ["F5", "Hark the herald angels sing,"],
                  ["F5", "Glory to the newborn"],
                  ["Csus", "King"],
                ],
                [
                  ["F/A", "Peace on earth and"],
                  ["Bb", "mercy"],
                  ["Csus", "mild,"],
                  ["F/A", "God and sinners"],
                  ["Bb", "recon"],
                  ["Csus", "ciled"],
                ],
                [
                  ["F5", "Joyful all ye nations rise,"],
                  ["F5", "Join the triumph of the"],
                  ["Csus", "skies"],
                ],
                [
                  ["F/A", "With angelic"],
                  ["Bb", "hosts pro"],
                  ["Csus", "claim,"],
                  ["F/A", "Christ is born in"],
                  ["Bb", "Bethle"],
                  ["Csus", "hem"],
                ],
                [
                  ["Bb", "Hark the herald"],
                  ["Gm", "angels"],
                  ["F#dim", "sing"],
                  ["Gm", ""],
                ],
                [
                  ["F/C", "Glory"],
                  ["C/Bb", "to the"],
                  ["F/A", "newborn"],
                  ["Bb/D", "King"],
                  ["C/E", ""],
                  ["F", ""],
                ],
                [
                  ["Bb", "Hark the herald"],
                  ["Gm", "angels"],
                  ["F#dim", "sing"],
                  ["Gm", ""],
                ],
                [
                  ["F/A", "Glory"],
                  ["Gm/Bb", "to the"],
                  ["F/C", "newborn"],
                  ["C", "King"],
                  ["Ebma9", ""],
                  ["x", ""],
                ],
              ],
            },
            {
              name: "Chorus 1",
              lyrics: [
                [
                  ["F", "Glo"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["Gm7", "ria"],
                  ["F/A", "…"],
                ],
                [
                  ["Gm7", "in"],
                  ["F/A", "excel"],
                  ["", "–"],
                  ["Csus", "sis"],
                  ["C", "De"],
                  ["", "–"],
                  ["", "o"],
                ],
                [
                  ["F/A", "Glo"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["Bb", "ria"],
                ],
                [
                  ["F/C", "in excel – sis"],
                  ["C", "De"],
                  ["", "–"],
                  ["", "o"],
                ],
              ],
            },
            {
              name: "Vamp / refrain",
              cue: "Instrumental.",
              lines: [
                ["F", "Eb", "Bb", "F", "Eb", "Bb"],
              ],
            },
            {
              name: "Verse 2",
              lyrics: [
                [
                  ["F5", "Hail the heaven-born Prince of Peace,"],
                  ["F5", "Hail the Son of"],
                  ["Csus", "righteousness"],
                ],
                [
                  ["F/A", "Light and life to"],
                  ["Bb", "all He"],
                  ["Csus", "brings,"],
                  ["F/A", "Risen with healing"],
                  ["Bb", "in His"],
                  ["Csus", "wings"],
                ],
                [
                  ["F5", "Mild He lays His glory by,"],
                  ["F5", "Born that man no more may"],
                  ["Csus", "die"],
                ],
                [
                  ["F/A", "Born to raise the"],
                  ["Bb", "sons of"],
                  ["Csus", "earth,"],
                  ["F/A", "Born to give them"],
                  ["Bb", "second"],
                  ["Csus", "birth"],
                ],
                [
                  ["Bb", "Hark the herald"],
                  ["Gm", "angels"],
                  ["F#dim", "sing"],
                  ["Gm", ""],
                ],
                [
                  ["F/C", "Glory"],
                  ["C/Bb", "to the"],
                  ["F/A", "newborn"],
                  ["Bb/D", "King"],
                  ["C/E", ""],
                  ["F", ""],
                ],
                [
                  ["Bb", "Hark the herald"],
                  ["Gm", "angels"],
                  ["F#dim", "sing"],
                  ["Gm", ""],
                ],
                [
                  ["F/A", "Glory"],
                  ["Gm/Bb", "to the"],
                  ["F/C", "newborn"],
                  ["C", "King"],
                  ["Ebma9", ""],
                  ["x", ""],
                ],
              ],
            },
            {
              name: "Chorus 2",
              lyrics: [
                [
                  ["F", "Glo"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["Gm7", "ria"],
                  ["F/A", "…"],
                ],
                [
                  ["Gm7", "in"],
                  ["F/A", "excel"],
                  ["", "–"],
                  ["Csus", "sis"],
                  ["C", "De"],
                  ["", "–"],
                  ["", "o"],
                ],
                [
                  ["F/A", "Glo"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["Bb", "ria"],
                ],
                [
                  ["F/C", "in excel – sis"],
                  ["C", "De"],
                  ["", "–"],
                  ["", "o"],
                ],
              ],
            },
          ],
        },
        {
          key: "G",
          change: true,
          sections: [
            {
              name: "Into G",
              cue: "Instrumental.",
              lines: [
                ["G/B", "Am", "G", "Am/E", "G/D", "D"],
              ],
            },
            {
              name: "Chorus 3",
              lyrics: [
                [
                  ["G/B", "Glo"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["Cma9", "ria, in ex"],
                  ["G/D", "celsis"],
                  ["D", "De"],
                  ["", "–"],
                  ["", "o"],
                ],
                [
                  ["G", "Glo"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["Am7", "ria, in"],
                  ["G/B", "excel"],
                  ["", "–"],
                  ["C", "sis"],
                  ["D(4)", "De"],
                  ["", "–"],
                  ["", "o"],
                ],
                [
                  ["G/B", "Glo"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["Cma9", "ria, in ex"],
                  ["G/D", "celsis"],
                  ["D", "De"],
                  ["", "–"],
                  ["", "o"],
                ],
              ],
            },
          ],
        },
        {
          key: "Ab",
          change: true,
          sections: [
            {
              name: "Into Ab",
              cue: "Instrumental.",
              lines: [
                ["Ab/C", "Bbm", "Ab", "Bbm/F", "Ab/Eb", "Eb"],
              ],
            },
            {
              name: "Chorus 4",
              cue: "Repeat.",
              lyrics: [
                [
                  ["Ab", "Glo"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["Bbm7", "ria"],
                  ["Ab/C", "…"],
                ],
                [
                  ["Bbm7", "in"],
                  ["Ab/C", "excel"],
                  ["", "–"],
                  ["Ebsus", "sis De-o"],
                ],
                [
                  ["Ab/C", "Glo"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["", "o"],
                  ["", "–"],
                  ["Db", "ria,"],
                  ["Ab/Eb", "in excel – sis"],
                  ["Eb", "De"],
                  ["", "–"],
                  ["", "o"],
                ],
                [
                  ["Fm7", "In ex"],
                  ["Eb/G", "cel"],
                  ["Ab", "sis"],
                  ["Bbm", "De"],
                  ["", "–"],
                  ["Ab/Eb", "o"],
                  ["Eb", ""],
                ],
              ],
            },
            {
              name: "Ending",
              cue: "Instrumental.",
              lines: [
                ["Ab", "Gb", "Db/F"],
                ["Ab", "Ab/C", "Gb/Bb", "Gb", "Db/F", "Ab"],
              ],
            },
          ],
        },
      ],
      note: "Chord placement is a best read of the band chart; check against the rehearsal track.",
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
