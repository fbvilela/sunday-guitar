// Chords are written in A and transposed on the page. Source: Bethel Music's official chart (in Ab).
// O Holy Night is public domain. Holy Forever is not, so it has only the words the chords land on.
const knees = `[F#m]Fall on your [C#m]knees, O [Bm]hear the angels’ [F#m]voices [E/G#]
O [A]ni-[E]ight di-[A/C#]vi-[D]ine, O [A]night, [E] when Christ was [A]born`

export default {
  title: 'O Holy Night / Holy Forever',
  artist: 'Bethel Music, Garett &amp; Kate',
  key: 'A',
  chart: 'https://files.cdn.bethelmusic.com/production/chords/O-Holy-Night-_-Holy-Forever-Chord-Chart-1.pdf',
  parts: [
    {
      name: 'O Holy Night', meter: '6/8', bpm: 78,
      sections: [
        ['Intro ×2', '| A | E/G# | D | A |'],
        ['Verse 1', `[A]O holy night, the [D]stars are brightly [A]shining
It is the [A]night of our [E]dear Savior’s [A]birth
[A]Long lay the world in [D]sin and error [A]pining
’Til [G#7]He ap-[C#m]peared and the [G#7]soul felt its [C#m]worth
A [E]thrill of hope, the [D]weary world re-[A]joices
For [E]yonder breaks a [D]new and glorious [A]morn [E/G#]
${knees}
O [E]ni-[D]ight di-[A/C#]vi-[D]ine, O [A]night, O [E]night di-[A]vine`],
        ['Verse 2', `[A]Truly He taught us to [D]love one an-[A]other
His law is [A]love and His [E]gospel is [A]peace
[A]Chains shall He break, for the [D]slave is our [F#m]brother
And [G#7]in His [C#m]Name all op-[G#7]pression shall [C#m]cease
[E]Sweet hymns of joy in [D]grateful chorus [A]raise we
Let [E]all within us [D]praise His holy [A]Name [E/G#]
[F#m]Christ is the [C#m]Lord, O [Bm]praise His Name for-[F#m]ever [E/G#]
His [A]pow-[E]er and [A/C#]glo-[D]ory [A]ever-[E]more pro-[A]claim
His [E]pow-[D]er and [A/C#]glo-[D]ory [A]ever-[E]more pro-[A]claim`],
        ['Pre-chorus', `${knees}
O [E]ni-[D]ight di-[A/C#]vi-[D]ine`],
      ],
    },
    {
      name: 'Holy Forever', meter: '4/4', bpm: 73,
      sections: [
        ['Chorus', `… [D]cry [E]holy … [A/C#]cries [F#m]holy
… [Bm]high [E]holy … [A]forever
… [D]sing [E]holy
… [A/C#]Kings [F#m]holy
… [Bm]be [E]holy … [A]forever`],
        ['Bridge', `… [D]Name … [E]Name …
… [F#m]Name … [D]all
… [D]thrones … [E]powers …
… [F#m]Name … [Bm]all`],
        ['Bridge · Alternate chords', `… [D]Name … [F#m]highest … [E]Name …
… [F#m]Name … [D]all
… [D]thrones … [F#m]dominions … [E]powers …
… [F#m]Name … [Bm]all`],
        ['Chorus · Alternate chords', `… [D]angels … [F#m]ho-[E]ly … [A/C#]cries [F#m]holy
… [Bm]high [E]holy … [A]forever
… [D]sing [F#m]ho-[E]ly
… [A/C#]Kings [F#m]holy
… [Bm]be [E]holy … [A]forever`],
        ['Tag', `… [Bm]be [E]holy [F#m]holy for-[E/G#]ever [D]
… [A/C#]always [Bm]be [E]holy … [F#m]forever [A]
… [Bm]be [E]holy … for-[A]ever`],
      ],
    },
  ],
}
