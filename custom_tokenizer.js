class CustomTokenizer {
  constructor() {
    this.encodedText = {};
    this.decodedText = "";
    this.specialTokens = {
      START: "<START>",
      END: "<END>",
    };
  }

  //encoding the word
  encodedWord(word) {
    let encodedArray = [];
    for (let i = 0; i < word.length; i++) {
      let value = word.charCodeAt(i);

      encodedArray.push(value);
    }
    // console.log(encodedArray);
    return encodedArray;
  }

  //decoding the word
  decodedWord(wordArray) {
    let decodedString = "";
    for (let i = 0; i < wordArray.length; i++) {
      let char = String.fromCharCode(wordArray[i]);
      decodedString += char;
    }
    return decodedString;
    // console.log(decodedString);
  }

  inputText(text) {
    // const textWithTokens = `${this.specialTokens.START} ${text} ${this.specialTokens.END}`;
    const words = text.split(/\s/);
    this.encodedText[0] = this.specialTokens.START;

    //Encoding the text
    for (let i = 1; i <= words.length; i++) {
      this.encodedText[i] = this.encodedWord(words[i - 1]);
    }
    this.encodedText[words.length + 1] = this.specialTokens.END;

    console.log("Encoded Object", this.encodedText);

    //Decoding the text
    Object.values(this.encodedText).forEach((value) => {
      this.decodedText = this.decodedText + " " + this.decodedWord(value);
    });

    console.log("Decoded String", this.decodedText);
  }
}

const tokenizer = new CustomTokenizer();

// tokenizer.encodedWord("Hello!");
tokenizer.inputText("Hello!!! this is me");
