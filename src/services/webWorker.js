const loopworker = () => {
    onmessage = async(e) => {
      try {
        const url = e.data
        const response = await fetch(url);
        const res =await response.json();
        const data = {
          res
        }
        postMessage(JSON.parse(JSON.stringify(data)));
        
      } catch (error) {
        console.log("error in web-worker",{error})
      }
    }
  }
  
  let code = loopworker.toString()
  code = code.substring(code.indexOf("{") + 1, code.lastIndexOf("}"))
  const blob = new Blob([code], { type: 'application/javascriptssky' })
  const workerScript = URL.createObjectURL(blob)
export default workerScript;