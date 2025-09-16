let = document.getElementById('inputBox')
let string = ""
let buttons = document.querySelectorAll('button')
Array.from(buttons).forEach((button) => {
    button.addEventListener('click', (e) => {
        if (e.target.innerHTML == '=') {
            try {
                string = eval(string) 
                document.querySelector('input').value = string
            } catch {
                document.querySelector('input').value = 'error'
            }
        }
        else if (e.target.innerHTML == 'C') {
            string = ""
            document.querySelector('input').value = string
        }
        else if (e.target.innerHTML == 'DE') {
            string = string.slice(0, -1)
            document.querySelector('input').value = string
        }
        else if (e.target.innerHTML == '%') {
            const match = string.match(/(\d+\.?\d*)$/);
            if (match) {
                const lastNumber = match[0];
                const percentValue = (parseFloat(lastNumber) / 100).toString();
                string = string.slice(0, -lastNumber.length) + percentValue;
                document.querySelector('input').value = string;
            }
        }
        else {
            console.log(e.target)
            string = string + e.target.innerHTML
            document.querySelector('input').value = string
        }
    })
})