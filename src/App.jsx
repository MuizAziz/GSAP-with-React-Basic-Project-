import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { useRef, useState } from "react"


const App = () => {

  const randomX = gsap.utils.random(-500,500,100)
  const randomY = gsap.utils.random(-200,200,30)
  const rotateX = gsap.utils.random(-360,360,30)
  const [xValue, setXValue] = useState(0)
  const [yValue, setYValue] = useState(0)
  const [roti, setroti] = useState(0)

  const boxRef = useRef()

  useGSAP(()=> {

    gsap.to(boxRef.current , {
      x:xValue,
      y:yValue,
      rotate:roti,
      duration:1
    })

  },[xValue,rotateX,yValue])



  return (
    <main>
  
    <button onClick={() => {
      setXValue(randomX)
      setroti(rotateX)
      setYValue(randomY)
      console.log(rotateX)
      console.log(randomX)
    }} >Animate</button>
    <img ref={boxRef} src="https://png.pngtree.com/png-vector/20230603/ourmid/pngtree-small-plane-clipart-vector-png-image_7119083.png" alt="" />

    </main>
  )
}

export default App







// import { useGSAP } from "@gsap/react"
// import gsap from "gsap"
// import { useRef, useState } from "react"


// const App = () => {

//   const randomX = gsap.utils.random(-500,500,100)
//   const rotateX = gsap.utils.random(-360,360,30)
//   const [xValue, setXValue] = useState(0)
//   const [roti, setroti] = useState(0)

//   const boxRef = useRef()

//   useGSAP(()=> {

//     gsap.to(boxRef.current , {
//       x:xValue,
//       rotate:roti,
//       duration:1
//     })

//   },[xValue,rotateX])



//   return (
//     <main>
  
//     <button onClick={() => {
//       setXValue(randomX)
//       setroti(rotateX)
//       console.log(rotateX)
//       console.log(randomX)
//     }} >Animate</button>
//     <div ref={boxRef} className="box"></div>

//     </main>
//   )
// }

// export default App