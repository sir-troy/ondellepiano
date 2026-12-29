/* Ondelle song library: 50 public-domain melodies shared by Ondelle Piano and Ondelle Organ Hall.
   Master copy: WORKSPACE-do-not-upload/shared/ondelle-songs.js (copy it into ondellepiano/ and ondelleorgan/ as songs.js).
   Notation: notes like C4 F#4 Bb3, R = rest. ":d" sets the length in beats (1 = quarter note) and stays until changed; fractions like :1/3 work.
   k = key (C, G, Am...), b = beats per bar, p = pickup beats, bpm = tempo, cr = beats per chord (default = b),
   c = optional chords ("C:4 G:2 ...") instead of the automatic harmony, h:0 = no chords, the bass doubles the melody.
   Output channels: 0 melody, 1 chords, 2 bass (the organ plays them on manual, second manual and pedals). */
(function(){
const S=[
// ---- Nursery and kids
{t:"Twinkle, Twinkle, Little Star",g:"Kids",k:"C",b:4,bpm:100,m:"C4:1 C4 G4 G4 A4 A4 G4:2 F4:1 F4 E4 E4 D4 D4 C4:2 G4:1 G4 F4 F4 E4 E4 D4:2 G4:1 G4 F4 F4 E4 E4 D4:2 C4:1 C4 G4 G4 A4 A4 G4:2 F4:1 F4 E4 E4 D4 D4 C4:2",cr:2},
{t:"Mary Had a Little Lamb",g:"Kids",k:"C",b:4,bpm:110,m:"E4:1 D4 C4 D4 E4 E4 E4:2 D4:1 D4 D4:2 E4:1 G4 G4:2 E4:1 D4 C4 D4 E4 E4 E4 E4 D4 D4 E4 D4 C4:4"},
{t:"Happy Birthday",g:"Kids",k:"C",b:3,p:1,bpm:100,m:"G4:.75 G4:.25 A4:1 G4 C5 B4:2 G4:.75 G4:.25 A4:1 G4 D5 C5:2 G4:.75 G4:.25 G5:1 E5 C5 B4 A4 F5:.75 F5:.25 E5:1 C5 D5 C5:3",c:"R:1 C:3 G7:6 C:6 F:3 C:2 G7:1 C:3"},
{t:"Row, Row, Row Your Boat",g:"Kids",k:"C",b:3,bpm:90,m:"C4:1.5 C4:1.5 C4:1 D4:.5 E4:1.5 E4:1 D4:.5 E4:1 F4:.5 G4:3 C5:.5 C5 C5 G4 G4 G4 E4 E4 E4 C4 C4 C4 G4:1 F4:.5 E4:1 D4:.5 C4:3",cr:3},
{t:"Frère Jacques",g:"Kids",k:"C",b:4,bpm:110,m:"C4:1 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4:1 F4 G4:2 G4:.5 A4 G4 F4 E4:1 C4 G4:.5 A4 G4 F4 E4:1 C4 C4 G3 C4:2 C4:1 G3 C4:2",c:"C:32"},
{t:"London Bridge Is Falling Down",g:"Kids",k:"C",b:4,bpm:110,m:"G4:1.5 A4:.5 G4:1 F4 E4 F4 G4:2 D4:1 E4 F4:2 E4:1 F4 G4:2 G4:1.5 A4:.5 G4:1 F4 E4 F4 G4:2 D4:2 G4:2 E4:1 C4:3"},
{t:"Old MacDonald Had a Farm",g:"Kids",k:"C",b:4,bpm:120,m:"C4:1 C4 C4 G3 A3 A3 G3:2 E4:1 E4 D4 D4 C4:3 G3:1 C4 C4 C4 G3 A3 A3 G3:2 E4:1 E4 D4 D4 C4:3 G3:.5 G3 C4:1 C4 C4 G3:.5 G3 C4:1 C4 C4:2 C4:.5 C4 C4:1 C4:.5 C4 C4:1 C4:.5 C4 C4 C4 C4:1 C4 C4:1 C4 C4 G3 A3 A3 G3:2 E4:1 E4 D4 D4 C4:4",cr:2},
{t:"Hot Cross Buns",g:"Kids",k:"C",b:4,bpm:100,m:"E4:1 D4 C4:2 E4:1 D4 C4:2 C4:.5 C4 C4 C4 D4 D4 D4 D4 E4:1 D4 C4:2",cr:2},
{t:"Yankee Doodle",g:"Kids",k:"C",b:4,bpm:120,m:"C4:.5 C4 D4 E4 C4 E4 D4:1 C4:.5 C4 D4 E4 C4:1 B3 C4:.5 C4 D4 E4 F4 E4 D4 C4 B3 G3 A3 B3 C4:1 C4",cr:2},
{t:"This Old Man",g:"Kids",k:"C",b:4,bpm:110,m:"G4:1 E4 G4:2 G4:1 E4 G4:2 A4:1 G4 F4 E4 D4 E4 F4:2 E4:1 F4 G4:2 C4:.5 C4 C4:1 C4:.5 D4 E4 F4 G4:1 D4 D4:2 G4:1 D4 F4 E4 D4:2 C4:2",cr:2},
{t:"Pop! Goes the Weasel",g:"Kids",k:"C",b:3,bpm:100,m:"C4:1 C4:.5 D4:1 D4:.5 E4:.5 G4 E4 C4:1 G3:.5 C4:1 C4:.5 D4:1 D4:.5 E4:1.5 C4:1 G3:.5 C4:1 C4:.5 D4:1 D4:.5 E4:.5 G4 E4 C4:1 G3:.5 A4:1.5 D4:1 F4:.5 E4:1.5 C4:1.5",cr:3},
{t:"The Wheels on the Bus",g:"Kids",k:"F",b:4,p:1,bpm:115,m:"C4:1 F4:.5 F4 F4:1 A4 C5 A4:1 F4:3 G4:1 E4 C4:2 C5:1 A4 F4 C4 F4:.5 F4 F4:1 A4 C5 A4:1 F4:3 G4:2 C4:1 C4 F4:4",cr:2},
{t:"Skip to My Lou",g:"Kids",k:"C",b:4,bpm:120,m:"E4:1 E4 C4 C4 E4 E4 G4:2 D4:1 D4 B3 B3 D4 D4 F4:2 E4:1 E4 C4 C4 E4 E4 G4:2 D4:1 F4 E4 D4 C4:2 C4:2",cr:4},
// ---- Christmas
{t:"Jingle Bells",g:"Christmas",k:"C",b:4,bpm:120,m:"E4:1 E4 E4:2 E4:1 E4 E4:2 E4:1 G4 C4:1.5 D4:.5 E4:4 F4:1 F4 F4:1.5 F4:.5 F4:1 E4 E4 E4:.5 E4 E4:1 D4 D4 E4 D4:2 G4:2 E4:1 E4 E4:2 E4:1 E4 E4:2 E4:1 G4 C4:1.5 D4:.5 E4:4 F4:1 F4 F4:1.5 F4:.5 F4:1 E4 E4 E4:.5 E4 G4:1 G4 F4 D4 C4:4",c:"C:16 F:4 C:4 D7:4 G7:4 C:16 F:4 C:4 G7:4 C:4"},
{t:"Silent Night",g:"Christmas",k:"C",b:3,bpm:84,m:"G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4 E4 G4:1.5 F4:.5 D4:1 C4:3 C4:3",c:"C:12 G7:6 C:6 F:6 C:6 F:6 C:6 G7:6 C:6 C:3 G7:3 C:6"},
{t:"Joy to the World",g:"Christmas",k:"C",b:4,bpm:96,m:"C5:2 B4:1.5 A4:.5 G4:3 F4:1 E4:2 D4:2 C4:3 G4:1 A4:3 A4:1 B4:3 B4:1 C5:3 C5:1 C5 B4 A4 G4 G4:1.5 F4:.5 E4:1 C5 C5 B4 A4 G4 G4:1.5 F4:.5 E4:1 E4 E4 E4 E4 E4:.5 F4 G4:3 F4:.5 E4 D4:1 D4 D4 D4:.5 E4 F4:3 E4:.5 D4 C4:1 C5:2 A4:1 G4:1.5 F4:.5 E4:1 F4 E4:2 D4:2 C4:4",cr:2},
{t:"Deck the Halls",g:"Christmas",k:"C",b:4,bpm:112,m:"G4:1.5 F4:.5 E4:1 D4 C4 D4 E4 C4 D4:.5 E4 F4 D4 E4:1.5 D4:.5 C4:1 B3 C4:2 G4:1.5 F4:.5 E4:1 D4 C4 D4 E4 C4 D4:.5 E4 F4 D4 E4:1.5 D4:.5 C4:1 B3 C4:2 D4:1.5 E4:.5 F4:1 D4 E4:1.5 F4:.5 G4:1 D4 E4:.5 F4 G4:1 A4:.5 B4 C5:1 B4 A4 G4:2 G4:1.5 F4:.5 E4:1 D4 C4 D4 E4 C4 A4:.5 A4 A4 A4 G4:1.5 F4:.5 E4:1 D4 C4:2",cr:2},
{t:"We Wish You a Merry Christmas",g:"Christmas",k:"C",b:3,p:1,bpm:110,m:"G3:1 C4 C4:.5 D4 C4 B3 A3:1 A3 A3 D4 D4:.5 E4 D4 C4 B3:1 G3 G3 E4 E4:.5 F4 E4 D4 C4:1 A3 G3:.5 G3 A3:1 D4 B3 C4:3"},
{t:"O Come, All Ye Faithful",g:"Christmas",k:"C",b:4,p:1,bpm:92,m:"C4:1 C4:2 G3:1 C4 D4:2 G3:2 E4:1 D4 E4 F4 E4:2 D4:1 C4 C4:2 B3:1 A3 B3 C4 D4 E4 B3:2 A3:1.5 G3:.5 G3:3"},
{t:"Hark! The Herald Angels Sing",g:"Christmas",k:"C",b:4,p:1,bpm:100,m:"G3:1 C4 C4:1.5 B3:.5 C4:1 E4 E4 D4:2 G4:1 G4 G4:1.5 F4:.5 E4:1 D4 E4 G3 C4 C4:1.5 B3:.5 C4:1 E4 E4 D4:2 G4:1 D4 D4:1.5 B3:.5 B3:1 A3 G3:2",cr:2},
{t:"The First Noel",g:"Christmas",k:"C",b:3,p:1,bpm:100,m:"E4:.5 D4 C4:1.5 D4:.5 E4 F4 G4:2 A4:.5 B4 C5:1 B4 A4 G4:2 A4:.5 B4 C5:1 B4 A4 G4 A4 B4 C5 G4 F4 E4:2 E4:.5 D4 C4:1.5 D4:.5 E4 F4 G4:2 C5:.5 B4 A4:2 A4:1 G4:2 C5:1 B4 A4 G4 A4 B4 C5 G4 F4 E4:3"},
{t:"God Rest Ye Merry, Gentlemen",g:"Christmas",k:"Am",b:4,p:1,bpm:116,m:"A3:1 A3 E4 E4 D4 C4 B3 A3 G3 A3 B3 C4 D4 E4:3 A3:1 A3 E4 E4 D4 C4 B3 A3 G3 A3 B3 C4 D4 E4:3 E4:1 F4 D4 E4 F4 G4 A4 E4 D4 C4 A3 B3 C4 D4:2 C4:1 D4 E4:2 F4:1 E4 E4 D4 C4 B3 A3:2 C4:1 B3 A3 D4:2 C4:1 D4 E4:2 F4:1 G4 A4 E4 D4 C4 B3 A3:2",cr:2},
{t:"Angels We Have Heard on High",g:"Christmas",k:"C",b:4,bpm:100,m:"E4:1 E4 E4 G4 G4:1.5 F4:.5 E4:2 E4:1 D4 E4 G4 E4:1.5 D4:.5 C4:2 E4:1 E4 E4 G4 G4:1.5 F4:.5 E4:2 E4:1 D4 E4 G4 E4:1.5 D4:.5 C4:2 E4:2 F4:.5 E4 D4 C4 F4:2 G4:.5 F4 E4 D4 G4:2 A4:.5 G4 F4 E4 F4:1.5 E4:.5 D4:2 C4:1 D4 G3:2 C4:4",cr:2},
// ---- Hymns
{t:"Old Hundredth (Doxology)",g:"Hymns",k:"G",b:4,bpm:80,m:"G4:2 G4:1 F#4 E4 D4 G4 A4 B4:2 B4:1 B4 A4 G4 C5 B4 A4:2 G4:2 A4:1 B4 A4 G4 E4 F#4 G4:2 D5:2 B4:1 G4 A4 C5 B4 A4 G4:4",cr:2},
{t:"Amazing Grace",g:"Hymns",k:"C",b:3,p:1,bpm:72,m:"G3:1 C4:2 E4:.5 C4 E4:2 D4:1 C4:2 A3:1 G3:2 G3:1 C4:2 E4:.5 C4 E4:2 D4:1 G4:3 G4:2 E4:1 G4:2 E4:.5 C4 E4:2 D4:1 C4:2 A3:1 G3:2 G3:1 C4:2 E4:.5 C4 E4:2 D4:1 C4:3",c:"R:1 C:6 F:3 C:9 G:6 C:3 C7:3 F:3 C:6 G:3 C:3"},
{t:"Jesus Loves Me",g:"Hymns",k:"C",b:4,bpm:96,m:"G4:1 E4 E4 D4 E4 G4 G4:2 A4:1 A4 C5 A4 A4 G4 G4:2 G4:1 E4 E4 D4 E4 G4 G4:2 A4:1 A4 G4 C4 E4 D4 C4:2 G4:2 E4:1 G4 A4 C5:3 G4:2 E4:1 C4 E4 D4:3 G4:2 E4:1 G4 A4 C5:2 A4:1 G4 C4 E4 D4 C4:4",cr:2},
{t:"Abide with Me",g:"Hymns",k:"C",b:4,bpm:70,m:"E4:2 E4:1 D4 C4:2 G4:2 A4:1 G4 G4 F4 E4:4 E4:2 F4:1 G4 A4:2 G4:2 F4:1 D4 E4 F#4 G4:4 E4:2 E4:1 D4 C4:2 G4:2 G4:1 F4 F4 E4 D4:4 D4:2 E4:1 F4 E4:1 D4 C4 F4 E4:2 D4:2 C4:4",cr:2},
// ---- Classical
{t:"Ode to Joy (Beethoven)",g:"Classical",k:"C",b:4,bpm:108,m:"E4:1 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2 E4:1 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:.5 C4:2 D4:1 D4 E4 C4 D4 E4:.5 F4 E4:1 C4 D4 E4:.5 F4 E4:1 D4 C4 D4 G3:2 E4:1 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:.5 C4:2",cr:2},
{t:"Für Elise (Beethoven)",g:"Classical",k:"Am",b:1.5,p:.5,bpm:66,m:"E5:.25 D#5 E5 D#5 E5 B4 D5 C5 A4:.5 R:.25 C4 E4 A4 B4:.5 R:.25 E4 G#4 B4 C5:.5 R:.25 E4 E5 D#5 E5 D#5 E5 B4 D5 C5 A4:.5 R:.25 C4 E4 A4 B4:.5 R:.25 E4 C5 B4 A4:1"},
{t:"Canon in D (Pachelbel)",g:"Classical",k:"C",b:4,bpm:72,m:"E5:2 D5 C5 B4 A4 G4 A4 B4 C5:1 B4 A4 G4 F4 E4 F4 G4 E5 D5 C5 B4 A4 G4 A4 B4 C5:4",c:"C:2 G:2 Am:2 Em:2 F:2 C:2 F:2 G:2 C:2 G:2 Am:2 Em:2 F:2 C:2 F:2 G:2 C:4"},
{t:"Minuet in G (Petzold)",g:"Classical",k:"G",b:3,bpm:112,m:"D5:1 G4:.5 A4 B4 C5 D5:1 G4 G4 E5:1 C5:.5 D5 E5 F#5 G5:1 G4 G4 C5:1 D5:.5 C5 B4 A4 B4:1 C5:.5 B4 A4 G4 F#4:1 G4:.5 A4 B4 G4 A4:3 D5:1 G4:.5 A4 B4 C5 D5:1 G4 G4 E5:1 C5:.5 D5 E5 F#5 G5:1 G4 G4 C5:1 D5:.5 C5 B4 A4 B4:1 C5:.5 B4 A4 G4 A4:1 B4:.5 A4 G4 F#4 G4:3"},
{t:"Brahms' Lullaby",g:"Classical",k:"C",b:3,p:1,bpm:80,m:"E4:.5 E4 G4:2 E4:.5 E4 G4:2 E4:.5 G4 C5:1 B4:1.5 A4:.5 A4:1 G4 D4:.5 E4 F4:1 D4 D4:.5 E4 F4:2 D4:.5 F4 B4 A4 G4:1 B4 C5:2 C4:.5 C4 C5:2 A4:.5 F4 G4:2 E4:.5 C4 F4:1 G4 A4 G4:2 C4:.5 C4 C5:2 A4:.5 F4 G4:2 E4:.5 C4 F4:1 E4 D4 C4:2"},
{t:"Eine kleine Nachtmusik (Mozart)",g:"Classical",k:"G",b:4,bpm:120,m:"G4:1 R:.5 D4 G4:1 R:.5 D4 G4 D4 G4 B4 D5:2 C5:1 R:.5 A4 C5:1 R:.5 A4 C5 A4 F#4 A4 D4:2 G4:1 G4 B4:1.5 A4:.5 G4:1 G4 B4:1.5 A4:.5 G4 B4 A4 G4 F#4:1 F#4 G4:4",cr:2},
{t:"Bridal Chorus (Wagner)",g:"Classical",k:"C",b:4,p:1,bpm:72,m:"G4:1 C5:1.5 C5:.5 C5:1 G4:1 D5:1.5 B4:.5 C5:1 G4:1 C5:1.5 F5:.5 F5:1 E5:1 D5:1.5 C5:.5 B4:1 C5:1 D5:4",cr:2},
{t:"William Tell Overture (Rossini)",g:"Classical",k:"C",b:2,bpm:120,m:"G4:.25 G4 G4:.5 G4:.25 G4 G4:.5 G4:.25 G4 C5:.5 D5 E5 G4:.25 G4 G4:.5 G4:.25 G4 C5:.5 E5:.25 E5 D5:.5 B4 G4 G4:.25 G4 G4:.5 G4:.25 G4 G4:.5 G4:.25 G4 C5:.5 D5 E5 C5:.25 E5 G5:1 F5:.25 E5 D5 C5 E5:.5 C5 C5:.5",cr:1},
{t:"Toccata in D minor (Bach)",g:"Classical",k:"Dm",b:4,bpm:60,h:0,m:"A5:.25 G5 A5:1.5 G5:.25 F5 E5 D5 C#5:1 D5:2 R:1 A4:.25 G4 A4:1.5 E4:.5 F4 C#4 D4:2 R:1 A3:.25 G3 A3:1.5 G3:.25 F3 E3 D3 C#3:1 D3:3"},
{t:"Jesu, Joy of Man's Desiring (Bach)",g:"Classical",k:"G",b:3,bpm:76,m:"G4:1/3 A4 B4 D5 C5 C5 E5 D5 D5 G5 F#5 G5 D5 B4 G4 A4 B4 C5 D5 E5 D5 C5 B4 A4 B4 G4 F#4 G4 A4 D4 F#4 A4 C5 B4 A4 B4:3",cr:1},
{t:"Morning Mood (Grieg)",g:"Classical",k:"C",b:3,bpm:60,m:"G4:.5 E4 D4 C4 D4 E4 G4 E4 D4 C4 D4:.25 E4 D4:.5 E4 G4 E4 G4 A4 E4 A4 G4 E4 D4 C4:1.5 G4:.5 E4 D4 C4 D4 E4 G4 E4 D4 C4 D4:.25 E4 D4:.5 E4 G4 E4 G4 A4 E4 A4 B4 G4 B4 C5:3.5"},
{t:"In the Hall of the Mountain King (Grieg)",g:"Classical",k:"Am",b:4,bpm:120,m:"A3:.5 B3 C4 D4 E4 C4 E4:1 D#4:.5 B3 D#4:1 D4:.5 Bb3 D4:1 A3:.5 B3 C4 D4 E4 C4 E4 A4 G4 E4 C4 E4 G4:2 A3:.5 B3 C4 D4 E4 C4 E4:1 D#4:.5 B3 D#4:1 D4:.5 Bb3 D4:1 A3:.5 B3 C4 D4 E4 C4 E4 A4 G4 E4 C4 E4 A4:2",h:0},
{t:"Spring (Vivaldi)",g:"Classical",k:"C",b:4,p:.5,bpm:100,m:"C5:.5 E5 E5 E5 D5:.25 C5 G5:1.5 G5:.25 F5 E5:.5 E5 E5 D5:.25 C5 G5:1.5 G5:.25 F5 E5:.5 F5 G5 F5 E5 D5:1.5",cr:2},
{t:"Can-Can (Offenbach)",g:"Classical",k:"C",b:2,bpm:132,m:"C4:1 D4:.5 F4 E4 D4 G4:1 G4 G4:.5 A4 E4 F4 D4:1 D4 D4:.5 F4 E4 D4 C4 C5 B4 A4 G4 F4 E4 D4 C4:1 D4:.5 F4 E4 D4 G4:1 G4 G4:.5 A4 E4 F4 D4:1 D4 D4:.5 F4 E4 D4 C4 G4 D4 E4 C4:2"},
{t:"Rondo alla Turca (Mozart)",g:"Classical",k:"Am",b:2,p:.5,bpm:120,m:"B4:.25 A4 G#4 A4 C5:1 D5:.25 C5 B4 C5 E5:1 F5:.25 E5 D#5 E5 B5 A5 G#5 A5 B5 A5 G#5 A5 C6:1 A5:.5 C6 B5 A5 G5 A5 B5 A5 G5 A5 B5 A5 G5 F#5 E5:1"},
// ---- Folk
{t:"Greensleeves",g:"Folk",k:"Am",b:3,p:1,bpm:96,m:"A4:1 C5:2 D5:1 E5:1.5 F5:.5 E5:1 D5:2 B4:1 G4:1.5 A4:.5 B4:1 C5:2 A4:1 A4:1.5 G#4:.5 A4:1 B4:2 G#4:1 E4:2 A4:1 C5:2 D5:1 E5:1.5 F5:.5 E5:1 D5:2 B4:1 G4:1.5 A4:.5 B4:1 C5:1.5 B4:.5 A4:1 G#4:1.5 F#4:.5 G#4:1 A4:3 A4:2 R:1 G5:3 G5:1.5 F#5:.5 E5:1 D5:2 B4:1 G4:1.5 A4:.5 B4:1 C5:2 A4:1 A4:1.5 G#4:.5 A4:1 B4:2 G#4:1 E4:3 G5:3 G5:1.5 F#5:.5 E5:1 D5:2 B4:1 G4:1.5 A4:.5 B4:1 C5:1.5 B4:.5 A4:1 G#4:1.5 F#4:.5 G#4:1 A4:3 A4:3"},
{t:"Auld Lang Syne",g:"Folk",k:"C",b:4,p:1,bpm:84,m:"G3:1 C4:1.5 B3:.5 C4:1 E4 D4:1.5 C4:.5 D4:1 E4:.5 D4 C4:1.5 C4:.5 E4:1 G4 A4:3 A4:1 G4:1.5 E4:.5 E4:1 C4 D4:1.5 C4:.5 D4:1 E4:.5 D4 C4:1.5 A3:.5 A3:1 G3 C4:3 A4:1 G4:1.5 E4:.5 E4:1 C4 D4:1.5 C4:.5 D4:1 A4 G4:1.5 E4:.5 E4:1 G4 A4:3 C5:1 G4:1.5 E4:.5 E4:1 C4 D4:1.5 C4:.5 D4:1 E4:.5 D4 C4:1.5 A3:.5 A3:1 G3 C4:3",cr:2},
{t:"Oh! Susanna",g:"Folk",k:"C",b:4,p:1,bpm:120,m:"C4:.5 D4 E4:1 G4 G4:1.5 A4:.5 G4:1 E4 C4:1.5 D4:.5 E4:1 E4 D4 C4 D4:3 C4:.5 D4 E4:1 G4 G4:1.5 A4:.5 G4:1 E4 C4:1.5 D4:.5 E4:1 E4 D4 D4 C4:4 F4:2 F4 A4:1 A4:2 A4:1 G4 G4 E4 C4 D4:3 C4:.5 D4 E4:1 G4 G4:1.5 A4:.5 G4:1 E4 C4:1.5 D4:.5 E4:1 E4 D4 D4 C4:4",cr:2},
{t:"When the Saints Go Marching In",g:"Folk",k:"C",b:4,p:3,bpm:120,m:"C4:1 E4 F4 G4:4 R:1 C4 E4 F4 G4:4 R:1 C4 E4 F4 G4:2 E4 C4 E4 D4:4 R:1 E4:1 E4 D4 C4:3 C4:1 E4:2 G4:1 G4 F4:4 R:1 E4 F4 G4 E4:2 C4 D4:4 C4:4",cr:2},
{t:"My Bonnie Lies over the Ocean",g:"Folk",k:"C",b:3,p:1,bpm:100,m:"G3:1 E4:1.5 D4:.5 C4:1 D4 C4 A3 G3 E3:2 R:2 G3:1 E4:1.5 D4:.5 C4:1 C4 B3 C4 D4:3 R:2 G3:1 E4:1.5 D4:.5 C4:1 D4 C4 A3 G3 E3:2 R:2 G3:1 A3 D4 C4 B3 A3 B3 C4:2"},
{t:"Oh My Darling, Clementine",g:"Folk",k:"C",b:3,p:1,bpm:100,m:"C4:.75 C4:.25 C4:1 G3:1 E4:.75 E4:.25 E4:1 C4:1 C4:.75 E4:.25 G4:1.5 G4:.5 F4 E4 D4:2 D4:.75 E4:.25 F4:1 F4:1 E4:.75 D4:.25 E4:1 C4:1 C4:.75 E4:.25 D4:1.5 G3:.5 B3 D4 C4:2"},
{t:"La Cucaracha",g:"Folk",k:"C",b:4,p:1.5,bpm:132,m:"G3:.5 G3 G3 C4:1.5 E4:1 R:.5 G3 G3 G3 C4:1.5 E4:1 R:1 C4:1 C4:.5 B3 B3 A3 A3 G3:2 R:.5 G3 G3 G3 B3:1.5 D4:1 R:.5 G3 G3 G3 B3:1.5 D4:1 R:1 G4:1 A4:.5 G4 F4 E4 D4 E4 C4:4.5",cr:2},
{t:"Aura Lee",g:"Folk",k:"C",b:4,p:1,bpm:80,m:"G3:1 C4 B3 C4 D4 A3 D4:2 C4:1 B3 A3 B3 C4:4 G3:1 C4 B3 C4 D4 A3 D4:2 C4:1 B3 A3 B3 C4:4 E4:1 E4 E4:2 E4:1 E4 E4:2 E4:1 D4 C4 D4 E4:4 E4:1 E4 F4 E4 D4 G3 D4:2 C4:1 B3 E4 D4 C4:4",cr:2}
];

// ---- engine
const PC={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function midi(n){const m=/^([A-G])([#b]?)(-?\d)$/.exec(n);if(!m)throw new Error('bad note '+n);return 12*(+m[3]+1)+PC[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)}
function num(s){if(s.includes('/')){const[a,b]=s.split('/');return +a/+b}return +s}
function parse(str){const out=[];let t=0,d=1;
  for(const tok of str.trim().split(/\s+/)){const[nm,ds]=tok.split(':');if(ds)d=num(ds);if(!(d>0))throw new Error('bad length '+tok);
    if(nm!=='R')out.push({t,d,n:midi(nm)});t+=d}
  return {notes:out,len:t}}
const Q={'':[0,4,7],m:[0,3,7],'7':[0,4,7,10],m7:[0,3,7,10],dim:[0,3,6]};
function chordPcs(name){const m=/^([A-G])([#b]?)(m7|m|7|dim)?$/.exec(name);if(!m)throw new Error('bad chord '+name);
  const r=(PC[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12)%12;return {r,pcs:Q[m[3]||''].map(x=>(x+r)%12)}}
function keyInfo(k){const minor=k.endsWith('m');const tn=midi(k.replace(/m$/,'')+'4')%12;
  const C=minor?[[0,'m',3],[7,'',2.6],[5,'m',2.2],[8,'',1.6],[3,'',1.2],[10,'',.8]]:[[0,'',3],[7,'',2.6],[5,'',2.4],[9,'m',1.4],[2,'m',1.1],[4,'m',.6]];
  return C.map(([o,q,pri])=>{const r=(tn+o)%12;return {r,pcs:Q[q].map(x=>(x+r)%12),pri,tonic:o===0}})}
function harmonize(s,notes,len){
  const cands=keyInfo(s.k),cr=s.cr||s.b,p=s.p||0,segs=[];
  const bounds=[0];if(p>0)bounds.push(p);for(let x=p+cr;x<len-1e-6;x+=cr)bounds.push(x);bounds.push(len);
  let prev=null;
  for(let i=0;i<bounds.length-1;i++){const a=bounds[i],b=bounds[i+1];let best=null,bs=-1e9;
    for(const c of cands){let sc=0;
      for(const nt of notes){const ov=Math.min(b,nt.t+nt.d)-Math.max(a,nt.t);if(ov<=0)continue;
        const inC=c.pcs.includes(nt.n%12);const strong=Math.abs(nt.t-a)<1e-6;
        sc+=(inC?1:-.6)*ov*(strong?1.8:1)}
      sc+=c.pri*.05;if(prev&&prev.r===c.r)sc+=.15;if(i===bounds.length-2&&c.tonic)sc+=2;if(i===0&&c.tonic)sc+=.4;
      if(sc>bs){bs=sc;best=c}}
    const has=notes.some(nt=>nt.t<b&&nt.t+nt.d>a);
    if(has)segs.push({t:a,d:b-a,r:best.r,pcs:best.pcs});prev=best}
  return segs}
function explicit(str){const segs=[];let t=0,d=4;
  for(const tok of str.trim().split(/\s+/)){const[nm,ds]=tok.split(':');if(ds)d=num(ds);if(nm!=='R'){const c=chordPcs(nm);segs.push({t,d,r:c.r,pcs:c.pcs})}t+=d}
  return segs}
function voice(pcs,below){const out=[];for(let n=below-1;n>=48&&out.length<3;n--)if(pcs.includes(n%12)&&!out.some(x=>x%12===n%12))out.push(n);return out.sort((a,b)=>a-b)}
function build(i){const s=S[i];const{notes,len}=parse(s.m);const spb=60/s.bpm;const ev=[];
  const add=(t,d,n,ch,v)=>{ev.push({t:t*spb,on:1,n,ch,v});ev.push({t:(t+d)*spb-.02,on:0,n,ch,v:0})};
  for(const nt of notes)add(nt.t,nt.d,nt.n,0,.85);
  if(s.h===0){for(const nt of notes)add(nt.t,nt.d,nt.n-12,2,.6)}
  else{const segs=s.c?explicit(s.c).filter(x=>x.t<len):harmonize(s,notes,len);
    const lo=Math.min(...notes.map(x=>x.n));
    for(const g of segs){const d=Math.min(g.d,len-g.t);if(d<=0)continue;
      const top=Math.min(lo,67);for(const n of voice(g.pcs,top))add(g.t,d,n,1,.45);
      let b=36+((g.r-36)%12+12)%12;if(b<38)b+=12;add(g.t,d,b,2,.6)}}
  ev.sort((a,b)=>a.t-b.t||a.on-b.on);
  return {title:s.t,ev,dur:len*spb}}
window.ONDELLE_SONGS={list:S.map((s,i)=>({i,title:s.t,group:s.g})),groups:[...new Set(S.map(s=>s.g))],build};
})();
