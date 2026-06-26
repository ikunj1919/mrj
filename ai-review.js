// ==========================================
// Maharajganj Poetry Club
// AI Review Engine v1.0
// ==========================================

class AIReview {

    constructor() {

        this.positiveWords = [
            "भारत","माँ","प्रेम","आशा","सत्य",
            "वीर","स्वतंत्रता","प्रकृति","जीवन",
            "संघर्ष","साहस","मानव","करुणा"
        ];

        this.negativeWords = [
            "घृणा","डर","हार","अंधकार",
            "क्रोध","हिंसा","निराशा"
        ];

    }

    // Total Words

    countWords(text){

        return text.trim().split(/\s+/).length;

    }

    // Emotion Score

    emotion(text){

        let score=0;

        this.positiveWords.forEach(word=>{

            if(text.includes(word)) score++;

        });

        this.negativeWords.forEach(word=>{

            if(text.includes(word)) score--;

        });

        if(score>=5) return "😊 Positive";

        if(score>=1) return "🙂 Balanced";

        if(score==0) return "😐 Neutral";

        return "😢 Serious";

    }

    // Originality

    originality(text){

        let unique=new Set(

            text.split(/\s+/)

        );

        let percent=

        Math.round(

        unique.size/

        this.countWords(text)

        *100

        );

        return percent;

    }

    // Readability

    readability(text){

        let words=this.countWords(text);

        let lines=text.split("\n").length;

        return Math.round(words/lines);

    }

    // AI Score

    score(text){

        let score=50;

        score+=this.originality(text)/2;

        score+=Math.min(this.countWords(text),100)/5;

        return Math.min(

        Math.round(score),

        100

        );

    }

    // Suggestion

    suggestion(text){

        let words=this.countWords(text);

        if(words<40){

            return "कविता थोड़ी और विस्तृत हो सकती है।";

        }

        if(this.originality(text)<60){

            return "शब्दों में अधिक विविधता लाएँ।";

        }

        return "रचना प्रभावशाली है।";

    }

    // Full Review

    review(text){

        return{

            words:this.countWords(text),

            emotion:this.emotion(text),

            originality:this.originality(text),

            readability:this.readability(text),

            score:this.score(text),

            suggestion:this.suggestion(text)

        };

    }

}


// ======================================

const ai=new AIReview();


// Example

/*

const poem=`

भारत की मिट्टी बोल रही,

वीरों की गाथा खोल रही।

`;

let result=

ai.review(poem);

console.log(result);

*/