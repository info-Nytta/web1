'use scrict'

const box = document.getElementById("box")
const inputs = document.getElementsByTagName("input")
const inputJobs = [ {"input":inputs[0],"job":"translateX","measure":"px"},
                    {"input":inputs[1],"job":"translateY","measure":"px"},
                    {"input":inputs[2],"job":"rotate","measure":"deg"},
                    {"input":inputs[3],"job":"scale","measure":""},
                    {"input":inputs[4],"job":"skewX","measure":"deg"}]

function transformChanged(){
    transforms=""
    for (const item of inputJobs)
        if (!isNaN(parseInt(item.input.value))) 
            transforms += `${item.job}(${item.input.value}${item.measure}) `
    box.style.transform = transforms
}

function reset(event) {
    if (confirm("Törölni fogja az eddigi beállításokat!")) {
        for (const item of inputs) item.value = ""
        window.location.reload()
    }
}