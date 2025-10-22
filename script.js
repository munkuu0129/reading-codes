const botName = "teacherBot";
console.log(`My name is ${botName}.`);

const subject = "JavaScript";
const topic = "strings";
console.log(`Today, you will learn about ${topic} in ${subject}.`);

console.log(subject.length); // урт
console.log(subject[0]);     // эхний үсэг
console.log(subject[1]);     // хоёр дахь үсэг
console.log(subject[subject.length - 1]); // сүүлийн үсэг

const learningIsFunSentence = "Learning is fun.";
console.log(learningIsFunSentence.indexOf("Learning")); // 0
console.log(learningIsFunSentence.indexOf("fun"));      // 12
console.log(learningIsFunSentence.indexOf("learning")); // -1
