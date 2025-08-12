<!-- CustomTokenizer -->

A simple JavaScript tokenizer that:

- Encodes words into their character code representations
- Decodes character codes back into text
- Adds special tokens (<START>, <END>) to mark sequence boundaries

<!--Limitations - Works without any external libraries -->

Features:

- Character-level encoding: Each character is converted into its Unicode character and stored in the array of objects
- Character-level decoding: Restores characters from their code points.
- Special tokens: Marks the start and end of a sequence.
- Automatic handling: You provide text, and it returns both encoded and decoded outputs.

How It Works:

Encoding

- Splits the input text into words (based on whitespace).
- Converts each character in each word to its Unicode character.
- Stores the encoded data in an object

Decoding

- Iterates over the encoded object values.
- Converts each code point array back into characters.
- Rebuilds the original text (excluding special tokens for display).

Example Usage
const tokenizer = new CustomTokenizer();

// Encode and decode text
tokenizer.inputText("Hello!!! this is me");
Console Output:
Encoded Object {
0: '<START>',
1: [72, 101, 108, 108, 111, 33, 33, 33],
2: [116, 104, 105, 115],
3: [105, 115],
4: [109, 101],
5: '<END>'
}

Decoded String <START> Hello!!! this is me <END>

Special Tokens
Token Purpose
<START> Marks the start of the encoded sequence
<END> Marks the end of the encoded sequence

Limitations-

- Splits only on spaces — punctuation is kept as part of words.
- No vocabulary learning — purely character-level encoding.
