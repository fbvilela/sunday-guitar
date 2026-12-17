const refrain = `Glo-[E]o-[F#m11]o-[E2/G#]o-[F#m11]o-[E/G#]o-[Bsus4]ria
[E/G#]In ex-[A2]celsis [Bsus4]De-[B]o`
const vamp = ['Vamp','| Dmaj13 E¹ F#¹ G#¹ B¹ C#¹ E¹ |']
const tag = '[Em7]In ex-[D/F#]cel-[G]sis [Am7]De-[G/D]o [D]'
const hark = [
['Intro',`| D2 A2/C# |
| B¹ C#¹ E¹ C#¹ B¹ F#¹ E¹ |
| D2 A2 |
| E2 F#m7 E/G# A E/B Badd4 |`],
['Intro · Soft','| E D2 A2/C# | E D2 A2/C# |'],
['Verse 1',`[E]Hark the herald angels sing
Glory to the new-born King
Peace on earth and mercy mild
[Bsus4]God and sinners reconciled`],
['Chorus 1',`[E/G#]Joyful [A2]all ye [Bsus4]nations [B]rise
[E/G#]Join the [A2]triumph [Bsus4]of the [B]skies
[A2]With angelic [F#m]host [C#/F]pro-[F#m]claim
[Bsus4]Christ [A6sus2]is [E/G#]born in [A2/C#]Beth-[B/D#]le-[E]hem
[A2]Hark the herald [F#m]an-[C#/F]gels [F#m]sing
[E/G#]Glor-[A6sus2]y [E/B]to the [B]newborn King`],
vamp,
['Refrain',refrain+' [G#¹] [B¹] [C#¹] [E¹]'],
['Refrain',refrain],
['Interlude','| E D2 A2/C# | E D2 A2/C# |'],
['Verse 2',`[E]Hail the heaven-born Prince of Peace
Hail the Sun of Righteousness
Light and life to all He [A2]brings
[Badd4]Risen with healing in His wings`],
['Chorus 2',`[E2/G#]Mild He [A2]lays His [Bsus4]glory [B]by
[E2/G#]Born that [A2]man no [Bsus4]more may [B]die
[A2]Born to raise the [F#m]sons [C#/F]of [F#m]earth
[Bsus4]Born to [A6sus2]give [E/G#]them [A2/C#]se-[B]cond [G#7b9/A]birth
[G#m11b5]Hark the [G13b5]herald [F#m7]an-[C#7/F]gels [F#m7]sing
[E2/G#]Glor-[A6sus2]y [E/B]to [B7sus4]the new-[B]born King`],
vamp,
['Refrain',refrain+' [G#¹] [B¹] [C#¹] [E¹]'],
['Refrain',refrain],
['Tag','[F#/A#]In ex-[G#m7]cel-[F#]sis [B2/D#]De-[F#/C#]o [C#]','F♯'],
['Refrain · Drums first','Gloria [F#2/A#]in ex-[B2]celsis [F#/C#]De-[C#]o'],
['Refrain',`[F#]Glo-[G#m11]o-[F#2/A#]o-[B2]ri-[F#/C#]i-[C#add4]a
[F#2/A#]In ex-[B2]celsis [F#/C#]De-[C#]o`],
['Tag','[G/B]In ex-[Am7]cel-[G]sis [C2/E]De-[G/D]o [Dadd4]\n| B¹ D¹ E¹ G¹ |','G'],
['Refrain',`Glo-[G]o-[Am11]o-[G2/B]o-[Am11]o-[G/B]o-[Dsus4]ria
[G/B]In ex-[C2]celsis [G/D]De-[D]o`],
['Tag',tag+'\n'+tag],
['Outro','| G2 F2 C2/E |\n| G2 G2/B F2/A F2 C2 |'],
['Ending','| G2 |']
]
const praise = `He shall be [C2]praised He shall be [Em7]praised
In [G]heaven and earth the [D(4)]same
He shall be [C2]praised He shall be [Em7]praised
Ex-[G]alted for endless [D(4)]days
The Lion of [C2]Judah the Lamb that was [G]slain
For-[Em7]ever and ever He [D(4)]reigns
He shall be [C2]praised [D(4)] [Em7]
[Em7]Praised [G] [D(4)] He [C2]shall be [G]praised`
const glory = `Glory in the [D/C]high-[C]est the [C/D]high-[D]est
Oh [D/E]lift your [Em7]voice and [G/B]sing
Jesus our Mes-[D/C]si-[C]ah is [C/D]with [D]us
Fall [D/E]down and [Em7]worship [D(4)]Him
We’re in the presence of the [G]King [Gsus]`
const hallelujah = `[G/B]We [C]sing, Halle-[G]lu-[D]jah
Halle-[G/B]lu-[C]jah, halle-[C/E]lu-[D]jah
We [C]sing, Halle-[G]lu-[D]jah
Halle-[G/B]lu-[C]jah, halle-[C/E]lu-[D]jah`
const bridge = `Jesus [G]Christ, our [Am7]King en-[G/B]throned
All the [Em]praise is Yours for-[D]ev-[C]ermore
Halle-[G]lujah [Am7]here be-[G/B]low
All the [Em]praise is Yours
For-[D]ev-[G]ermore`
const joy = `[C]Joy of the Lord
The [Dm7]joy of the Lord
Is [F2]my strength
The [C]joy of the Lord
The [Dm7]joy of the Lord
Is [F2]my strength`
const hook = `The [C]joy of the Lord
The [Dm7]joy of the Lord is my strength`
const post = `[Am7]O my soul [G]bless His Name
[C/E]All that is [Dm7]within me say
${hook}`
const rise = `Let it [Gsus4]rise [G]up like a [F2]river [C]
Over[Gsus4]flow-[G]ing Holy [F2]Spirit [C]`
export default {
hark,
praised: [
['Intro / Turnaround / Outro','| G | G | G | G | (G)'],
['Verse 1',`[G]Lift up the banner oh [C2]lift up His [G]name
[Em7]Jesus the Savior is [C2]here in this [G]place
For [G]all of eternity [C2]praise will re-[G]sound
I [Em7]don’t have to [D(4)]wait no I’ll [C2]sing it right [G]now`],
['Chorus',praise],
['Verse 2',`No [G]trouble or trial will [C2]silence my [G]song
My [Em7]strength is in Jesus the [C2]rock I stand [G]on
Through [G]mountains and valleys my [C2]joy will re-[G]main
[Em7]I’ve got a [D(4)]hope ’cause He’s [C2]emptied the [G]grave`],
['Chorus',praise],
['Bridge 1A',`[G]Everybody clap your hands [Am] [G]everybody move your feet [Am]
[G]Isn’t He worthy [Em7]worthy of [C2]everything
[G]Give it all don’t hold back [Am] [G]praise Him with all you have [Am]
[G]Isn’t He worthy [Em7]worthy of [C2]everything`],
['Bridge 1B',`[G]Everybody clap your hands [Am7(4)]everybody move your feet
[G/B]Isn’t He worthy [Em7]worthy of [D(4)]everything
[C2]Give it all don’t hold back [D(4)]praise Him with all you have
[Em7]Isn’t He worthy [G]worthy of [Em7]ev-[D(4)]’ry-[C2]thing`],
['Chorus',praise],['Outro','| G | G | G | G | G |']
],
presence: [
['Verse 1',`A [G]silence has been broken by the Word
The [G/B]darkness has been [C2]lifted by the [Dsus]Light [D]
The [Em7]majesty of heaven came to [G/B]earth
So [C2]humbly that we barely recog-[D(4)]nize
We’re in the presence of the [G]King [Gsus]`],
['Verse 2',`The [G]Infinite Incarnate in a child
The [G/B]Savior of man-[C2]kind in Mary’s [Dsus]hands [D]
Al-[Em7]mighty God revealed before our [G/B]eyes
If [C2]only we could fully under-[D(4)]stand
We’re in the presence of the [G]King`],
['Chorus',glory],
['Verse 3',`The [G]perfect Lamb of God was born to die
His [G/B]blood has paid the [C2]way to holy [D(4)]ground
The [Em7]veil that stood between is open [G/B]wide
There’s [C2]nothing that can separate us [D(4)]now`],
['Chorus',glory],
['Tag',`We’re in the presence of the [G]King [Gsus]
We’re in the presence of the [Em7]King [C2]
1. We’re in the presence of the [G/B]King [D(4)]
2. We’re in the [D(4)]presence of the [G]King`],
['Instrumental','| C2 | D(4) | C2 | D(4) |'],
['Bridge 1A',`[C2]What kind of song will you sing [D(4)]what kind of gift will you bring
[C2]Let’s give Him everything [D(4)]we’re in the presence of the King
[C2]All the glory is His [D(4)]and He’s here in our midst
[C2]What an honor it is [D(4)]we’re in the presence of the King`],
['Bridge 1B',`[C2]What kind of song will [Em7]you sing [D(4)]what kind of gift will [G/B]you bring
[C2]Let’s give Him eve-[Em7]rything [D(4)]we’re in the presence [G/B]of the King
[C2]All the glory [Em7]is His [D(4)]and He’s here in our midst
[C/E]And what an honor it [D/F#]is`],
['Chorus',glory],['Last tag','We’re in the [D(4)]presence of the [G]King']
],
noel: [
['Intro','| D5 / / / | / / / / |'],
['Verse 1',`The [D5]first No-[D5/C#]el, the [G2/B]angel did [D/A]say
Was to [G2]certain poor [D2/F#]shepherds
In [A4]fields as they [D]lay
In [D]fields where [Dmaj9/F#]they lay [G2]keeping their [D/F#]sheep
On a [Em7]cold winter’s [D/F#]night that [Asus]was so [D]deep [G/D]`],
['Chorus 1',`No-[D]el, no-[Dmaj9/F#]el, no-[G]el, no-[D/F#]el
[Bm]Born is the [D/A]King of [G]Is-[A]ra-[D]el`],
['Interlude 1','| (D) / / | G / / | D / / | G / |'],
['Verse 2',`Then [D]let us [A/C#]all with [G]one ac-[D/F#]cord
Sing [G]praises [D/F#]to our [A]heavenly [D]Lord
That [D]hath made [F#m]heav’n and [G]earth of [D/F#]nought
And [Em7]with His [D/F#]blood man-[A]kind has [D]bought`],
['Chorus 2',`No-[D]el, no-[F#m]el, no-[G]el, no-[D/A]el [A]
[Bm]Born is the [F#m7/A]King of [G]Is-[A]ra-[G]el`],
['Interlude 2','| (G) / / | A/G / / | Gmaj7 / / | A/G / |'],
['Chorus 3',`He is [D]born, [A]He [Bm]is born
The [D/F#]Son of [G]God has [Bm]come [A]to dwell
The King of [Bm]kings and Lord [G]of Lords
Emma-[C]nuel [G/B] [A]
He is [D]born, [A]He [Bm]is born
[D/F#]Hope for [G]all, now [G/B]go [A]and tell
He has [Bm]come to save [G]the world
We sing No-[Asus]el [A]`],
['Final chorus',`No-[E]el, [B]no-[C#m]el, [E/G#]no-[A]el, [C#m]no-[B]el
The King of [C#m]kings and Lord [A]of lords
Emma-[D]nuel [A/C#] [B]
No-[E]el, [B]no-[C#m]el, [E/G#]no-[A]el, [A/C#]no-[B]el
He has [C#m]come to save [A]the world
We [B]sing [A]Noel, [B/A] [A](noel), (no-[Amaj9]el)`,'E shapes · Capo 3 · Sounds G']
],
hallelujah: [
['Intro ×2','| Em C | G | Em C2(no3) | G |'],
['Verse 1',`We are an [Em7]altar of [C2(no3)]broken [G]stones
But You de-[Em7]light in the [C2(no3)]offer-[Dsus]ing
You have the [Em7]heavens to [C2(no3)]call Your [G]home
But You a-[Em7]bide in the [D]song we [G]sing`],
['Verse 2',`Ten thousand [Em7]angels sur-[C2(no3)]round Your [G]throne
To bring You [Em7]praise that will [C2(no3)]never [Dsus]cease
But halle-[Em7]lujah from [C2(no3)]here be-[G]low
Is still Your [Em7]favorite [D]melo-[G]dy`],
['Chorus',hallelujah],
['Turnaround','| Em C | G | Em C2(no3) | G |'],
['Verse 3',`And should the [Em7]fire that [C2(no3)]once burned [G]bright
Become an [Em7]ember my [C2(no3)]eyes can’t [Dsus]see
I will re-[Em7]member Your [C2(no3)]sacri-[G]fice
I will a-[Em7]bide in Your [D]love for [G]me`],
['Chorus',hallelujah],
['Bridge',bridge],['Bridge · 2nd time',bridge+' [Gsus] [G]'],
['Verse 4',`Oh what a [Em7]wonderful [C2(no3)]day to [G]come
When ev’ry [Em7]knee bows be-[C2(no3)]fore Your [Dsus]Name [D]
But we will [Em7]not wait until it [G/B]does
For here and [C]now shall Your [D]King-[G]dom reign
| Gsus | G | Gsus |`],
['Final chorus',hallelujah+' [C]']
],
joy: [
['Intro','| C Dm7 F2 |'],['Intro · All in','| C Dm7 F2 | C Dm7 F2 |'],
['Verse 1',`[C]Joy to the world
[Csus4]The [C]Lord [Dm/C]is [C]come
Let [F2]Earth re[Gadd4]ceive her [C]king
Let [C]every heart prepare Him room
And [C]heaven and nature sing
And [Gadd4]heaven and nature sing
And [C/E]heaven and [F2]heaven
And [Gsus4]nat-[G]ure sing`],
['Turnaround','| C Dm7 F2 |'],
['Verse 2',`[C]Joy to the world
[Csus4]The [C]Sav[Dm/C]ior [C]reigns
Let [F2]all their [Gadd4]songs em[C]ploy
While [C]fields and floods
Rocks hills and plains
Re[C]peat the sounding joy
Re[Gadd4]peat the sounding joy
Re[C/E]peat re[F2]peat the [Gsus4]sound[G]ing`],
['Chorus',joy],['Post-chorus',post],
['Turnaround ×2','| C Dm7 F2 | C Dm7 F2 |'],
['Bridge 1',rise],['Bridge 2',rise.replace('rise [G]up like a [F2]river','pour [G]out with no [F2]limit')],
['Bridge 1',rise],['Bridge 2',`Let it [Gsus4]pour [G]out with no [F2]limit [C/E]
Over[Gsus4]flow-[G]ing Holy [F2]Spirit`],
['Verse 3',`[C]He rules the world
[Csus4]With [C]truth [Dm/C]and [C]grace
And [F2]makes the [Gadd4]nations [Am9]prove
The [C]glories of His righteousness
And [C]wonders of His [C/E]love
And [Gadd4]wonders of His [G/B]love
And [C/E]wonders [F2]wonders
[Gsus4]Of [G]His love`],
['Turnaround · Lay out','Synth line'],
['Turnaround · Bass and kick','| C¹ D¹ F¹ |'],
['Turnaround · All in','| C Dm7 F2 | C Dm7 F2 |'],
['Chorus',joy],['Post-chorus ×2',post],
['Post-chorus · Driving',`[Am7]O my soul [G/B]bless His Name
[C/E]All that is with[F]in [C/E]me [Dm7]say
${hook}`],
['Outro ×2','| C Dm7 F2 | C Dm7 F2 |'],['Ending','| C |']
]}
