    const quizData = [
      { question: "Q1: Which language runs in a web browser?", a: "Java", b: "C", c: "Python", d: "JavaScript", correct: "d" },
      { question: "Q2: What does CSS stand for?", a: "Central Style Sheets", b: "Cascading Style Sheets", c: "Cascading Simple Sheets", d: "Cars SUVs Sailboats", correct: "b" },
      { question: "Q3: What does HTML stand for?", a: "Hypertext Markup Language", b: "Hypertext Markdown Language", c: "Hyperloop Machine Language", d: "Helicopters Terminals Motorboats Lamborginis", correct: "a" },
      { question: "Q4: What year was JavaScript launched?", a: "1996", b: "1995", c: "1994", d: "none of the above", correct: "b" },
      { question: "Q5: What is the difference between null and undefined in JavaScript?", a: "Null is a value of nothing while undefined means a variable has not been assigned a value", b: "Undefined is a value of nothing while null means a variable has not been assigned a value", c: "Null and undefined are the same thing", d: "There is no difference between null and undefined", correct: "a" },
      { question: "Q6: What is the output of the following code: console.log(typeof [])", a: "Array", b: "Object", c: "Undefined", d: "String", correct: "b" },
      { question: "Q7: What is the correct way to create a new object in JavaScript?", a: "var obj = Object()", b: "var obj = new Object()", c: "var obj = {}", d: "All of the above", correct: "c" },
      { question: "Q8: What is the output of the following code: console.log(1 + '2' + 3 + 4)", a: "1234", b: "10", c: "9", d: "NaN", correct: "a" },
      { question: "Q9: What is the difference between == and === in JavaScript?", a: "== compares two values for equality, while === compares two values for equality and type", b: "== compares two values for equality and type, while === compares two values for equality", c: "== and === are the same thing", d: "There is no difference between == and ===", correct: "a" },
      { question: "Q10: What is the output of the following code: console.log(typeof 42)", a: "String", b: "Number", c: "Object", d: "Undefined", correct: "b" },
      { question: "Q11: What is the command used to create a new directory in Linux?", a: "create", b: "mkdir", c: "newdir", d: "makedir", correct: "b" },
      { question: "Q12: What does CPU stand for?", a: "Central Processing Unit", b: "Computer Processing Unit", c: "Core Processing Unit", d: "Control Processing Unit", correct: "a" },
      { question: "Q13: What is the main difference between HTTP and HTTPS?", a: "HTTP is faster than HTTPS", b: "HTTPS is more secure than HTTP", c: "HTTP uses port 80, while HTTPS uses port 443", d: "There is no difference between HTTP and HTTPS", correct: "b" },
      { question: "Q14: Which of the following is a block-level element in HTML?", a: "a", b: "span", c: "div", d: "p", correct: "c" },
      { question: "Q15: What is the purpose of the alt attribute in an img tag?", a: "To provide a caption for the image", b: "To specify the width of the image", c: "To specify the height of the image", d: "To provide alternative text for the image", correct: "d" },
      { question: "Q16: What is the purpose of the z-index property in CSS?", a: "To specify the position of an element", b: "To specify the color of an element", c: "To specify the font of an element", d: "To specify the stacking order of an element", correct: "d" },
      { question: "Q17: Which of the following is a CSS preprocessor?", a: "Sass", b: "LESS", c: "Stylus", d: "All of the above", correct: "d" },
      { question: "Q18: What is the difference between margin and padding in CSS?", a: "Margin is the space outside the border, while padding is the space inside the border", b: "Margin is the space inside the border, while padding is the space outside the border", c: "Margin and padding are the same thing", d: "None of the above", correct: "a" },
      { question: "Q19: What does OOP stand for?", a: "Object-Oriented Programming", b: "Object-Oriented Protocol", c: "Object-Oriented Processing", d: "Object-Oriented Procedure", correct: "a" },
      { question: "Q20: What is the purpose of the this keyword in JavaScript?", a: "To refer to the current object", b: "To create a new object", c: "To refer to the parent object", d: "To refer to the child object", correct: "a" },
      { question: "Q21: What does PHP stand for?", a: "Personal Home Page", b: "PHP: Hypertext Preprocessor", c: "Private Hypertext Processor", d: "Preprocessed Hypertext Pages", correct: "b" },
      { question: "Q22: Which HTML attribute is used to define inline styles?", a: "style", b: "class", c: "id", d: "font", correct: "a" },
      { question: "Q23: What does SQL stand for?", a: "Structured Query Language", b: "Simple Query Language", c: "Standard Query Language", d: "Secondary Query Language", correct: "a" },
      { question: "Q24: What is the correct HTML element for the largest heading?", a: "h6", b: "h2", c: "h1", d: "heading", correct: "c" },
      { question: "Q25: What is the correct HTML element for inserting a line break?", a: "break", b: "lb", c: "br", d: "line", correct: "c" },
      { question: "Q26: What is the correct CSS syntax for targeting all <p> elements with a class of 'intro'?", a: ".intro {p}", b: "#intro p", c: "p.intro", d: "p .intro", correct: "c" },
      { question: "Q27: What does AJAX stand for?", a: "Asynchronous JavaScript and XML", b: "Advanced JavaScript and XML", c: "Asynchronous JSON and XML", d: "Advanced JSON and XML", correct: "a" },
      { question: "Q28: Which HTML tag is used to define an image?", a: "img", b: "picture", c: "image", d: "photo", correct: "a" },
      { question: "Q29: Which CSS property is used to change the background color of an element?", a: "color", b: "background-color", c: "font-color", d: "text-color", correct: "b" },
      { question: "Q30: Which HTML tag is used to define a hyperlink?", a: "link", b: "a", c: "href", d: "hyperlink", correct: "b" },
      { question: "Q31: What does XML stand for?", a: "eXtensible Markup Language", b: "eXact Markup Language", c: "eXecutable Markup Language", d: "eXplicit Markup Language", correct: "a" },
      { question: "Q32: Which of the following is not a JavaScript data type?", a: "string", b: "number", c: "boolean", d: "character", correct: "d" },
      { question: "Q33: Which of the following is the correct syntax to declare a variable in JavaScript?", a: "var myVar = 5;", b: "variable myVar = 5;", c: "int myVar = 5;", d: "myVar = 5;", correct: "a" },
      { question: "Q34: What is the correct way to add an element to the end of an array in JavaScript?", a: "array.add('new element')", b: "array.insert('new element')", c: "array.push('new element')", d: "array.append('new element')", correct: "c" },
      { question: "Q35: What does the 'this' keyword refer to in JavaScript?", a: "The global object", b: "The function it belongs to", c: "The object that owns the function", d: "The previous object in the call stack", correct: "c" },
      { question: "Q36: Which of the following is not a valid way to create a function in JavaScript?", a: "function myFunction() { }", b: "var myFunction = function() { }", c: "var myFunction = () => { }", d: "myFunction() { }", correct: "d" },
      { question: "Q37: Which of the following is not a valid JavaScript comparison operator?", a: "===", b: "!==", c: "||", d: "<=", correct: "c" },
      { question: "Q38: What is the difference between null and undefined in JavaScript?", a: "They are the same", b: "null is the absence of a value while undefined is the absence of a defined value", c: "undefined is the absence of a value while null is the absence of a defined value", d: "There is no difference", correct: "b" },
      { question: "Q39: Which of the following is not a JavaScript loop statement?", a: "for", b: "while", c: "do-while", d: "until", correct: "d" },
      { question: "Q40: What is the purpose of the 'use strict' statement in JavaScript?", a: "To enable strict mode which enforces stricter parsing and error handling", b: "To disable strict mode which allows for looser parsing and error handling", c: "To define a strict variable naming convention", d: "To enable strict type checking", correct: "a" },
      { question: "Q41: What is a callback function in JavaScript?", a: "A function that is called when an event occurs", b: "A function that is passed as an argument to another function and is executed inside that function", c: "A function that is called before another function", d: "A function that is executed at the end of a program", correct: "b" },
      { question: "Q42: What is the DOM in JavaScript?", a: "A database of web pages", b: "A programming language", c: "A web server", d: "A programming interface for web documents", correct: "d" },
      { question: "Q43: What is the difference between null and undefined in JavaScript?", a: "null is an object, while undefined is a type", b: "null is a type, while undefined is an object", c: "null represents the intentional absence of any object value, while undefined represents an uninitialized value", d: "undefined represents the intentional absence of any object value, while null represents an uninitialized value", correct: "c" },
      { question: "Q44: What is a closure in JavaScript?", a: "A function that is called when an event occurs", b: "A function that is passed as an argument to another function and is executed inside that function", c: "An inner function that has access to the outer function's variables", d: "A function that is executed at the end of a program", correct: "c" },
      { question: "Q45: What is the difference between == and === in JavaScript?", a: "They are the same thing", b: "== compares values without regard to type, while === compares both value and type", c: "== compares both value and type, while === compares values without regard to type", d: "== is used for string comparison, while === is used for number comparison", correct: "b" },
      { question: "Q46: What is the difference between let and var in JavaScript?", a: "They are the same thing", b: "var is used to declare variables with block scope, while let is used to declare variables with function scope", c: "let is used to declare variables with block scope, while var is used to declare variables with function scope", d: "var is used for integer values, while let is used for string values", correct: "c" },
      { question: "Q47: What is the purpose of the 'use strict' statement in JavaScript?", a: "To enable strict mode for the entire program", b: "To disable strict mode for the entire program", c: "To enable strict mode for a specific function or block of code", d: "To disable strict mode for a specific function or block of code", correct: "c" },
      { question: "Q48: What is a generator function in JavaScript?", a: "A function that generates random numbers", b: "A function that returns an iterator object", c: "A function that generates HTML code", d: "A function that generates CSS code", correct: "b" },
      { question: "Q49: Which of the following is not a programming language?", a: "Java", b: "Python", c: "HTML", d: "C++", correct: "c" },
      { question: "Q50: What is the difference between padding and margin in CSS?", a: "Padding adds space inside an element, while margin adds space outside an element", b: "Margin adds space inside an element, while padding adds space outside an element", c: "Padding is used for horizontal spacing, while margin is used for vertical spacing", d: "Margin is used for horizontal spacing, while padding is used for vertical spacing", correct: "a" }
    ];

      let page = 0,ans = []
      const perpage = 10
      let total = Math.ceil(quizData.length/perpage)

      function render(){
        const start = page * perpage
        let end = start + perpage
        const question = quizData.slice(start,end)
        console.log(question);

        document.getElementById('quiz').innerHTML = question.map((q,i) =>{
           const ind = start + i
           return`
           <div class="question-card">
              <h3>${q.question}</h3>
              <div class="options">
                ${['a','b','c','d'].map(opt =>`
                  <div class="option ${ans[ind] === opt ? 'selected' : ''}" onclick="select(${ind},'${opt}')">
                    <input type="radio" name="q${ind}" value="${opt}" ${ans[ind] === opt ? 'checked' : ''}>
                    <label for="q${ind}">${q[opt]}</label>
                  </div>
                `).join('')}
              </div>
            </div>
          `}).join('')

          document.getElementById("count").textContent= `Question ${start + 1}-${Math.min(end ,quizData.length)} of ${quizData.length}`;
          document.getElementById('progress').style.width = ((ans.filter(a => a).length/quizData.length * 100) + '%');
          document.getElementById('back').disabled = page === 0;
          document.getElementById('next').textContent = page === total - 1 ? 'submit' : 'next';
        
      }

      function select (ind,val){
        console.log(val,ind);
        
        ans[ind] = val
        render()
      }
      render()

      function check(){
        const start = page * perpage,end = Math.min(start + perpage, quizData.length)
        for(let i = start; i < end; i++){
          if(!ans[i]) return false;
        }
        return true;
      }

      document.getElementById('next').onclick= () =>{
        if(!check()){
          alert('Kindly answer all questions on this page!')
          return;
        }
        if(page < total - 1){
          page++
          render()
        }
        else{
          const score = ans.filter((a,i) => a === quizData[i].correct).length
          document.getElementById('app').innerHTML = `
            <div class="result">
              <h2>Quiz Completed!</h2>
              <div class="score" ${score}/${quizData.length}></div>
              <p>You scored ${((score/quizData.length)*100).toFixed(1)}%</p>
              <button class="btn btn-next" onclick="location.reload()">Restart Quiz</button>
            </div>
             
          `
        }
      }

      document.getElementById('back').onclick = () => {
        if(page > 0){
          page--
          render()
        }
      }
      render()

















