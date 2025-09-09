 let name = prompt("Enter your name:");
    let n = +prompt("Enter a number:");
    let out = `<h1>welcome ${name}, Table of ${n}</h1>`;
    for(let i=1;i<=20;i++){
      out += `${n} x ${i} = ${n*i}<br>`;
    }
    document.getElementById('output').innerHTML = out;