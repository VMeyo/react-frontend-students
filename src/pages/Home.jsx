import { useEffect } from "react"

export default function Home() {

  useEffect(() => {

    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response) => response.json())
    .then((data) => {
        console.log("Data", data)});
    }, [x])

  return (
    <div>
      Home
    </div>
  )
}
