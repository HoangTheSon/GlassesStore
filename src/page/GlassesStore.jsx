import React, { useState } from 'react'

const arrGlasses = [
  { id: 1, price: 30, name: "GUCCI G8850U", url: "./img/v1.png", desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip." },
  { id: 2, price: 50, name: "GUCCI G8759H", url: "./img/v2.png", desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip." },
  { id: 3, price: 30, name: "DIOR D6700HQ", url: "./img/v3.png", desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip." },
  { id: 4, price: 70, name: "DIOR D6005U", url: "./img/v4.png", desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip." },
  { id: 5, price: 40, name: "PRADA P8750", url: "./img/v5.png", desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip." },
  { id: 6, price: 60, name: "PRADA P9700", url: "./img/v6.png", desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip." },
  { id: 7, price: 80, name: "FENDI F8750", url: "./img/v7.png", desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip." },
  { id: 8, price: 100, name: "FENDI F8500", url: "./img/v8.png", desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip." },
  { id: 9, price: 60, name: "FENDI F4300", url: "./img/v9.png", desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip." }
]

export default function GlassesStore() {
  const [dataGlasses, setDataGlasses] = useState(arrGlasses[0])

  const styleImg = {
    width: '100px',
    padding: '10px',
    margin: '10px',
    border: "1px solid black",
    cursor: 'pointer'
  }

  return (
    <div
      style={{
        backgroundImage: "url(/img/background.jpg)",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        minHeight: "100vh"
      }}
    >
      <div style={{ backgroundColor: "rgba(0,0,0,0.5)", minHeight: "100vh" }}>
        <h3 className="text-center text-light p-5" style={{ backgroundColor: "rgba(0,0,0,0.3)" }}>
          TRY GLASSES APP ONLINE
        </h3>

        <div className="container">
          <div className="row text-center">

            <div className="col-6 d-flex justify-content-center">
              <div className="position-relative" style={{ width: 300 }}>

                <img src="/img/model.jpg" alt="" style={{ width: 300 }} />

                <img
                  className="position-absolute" src={dataGlasses.url} alt="..."style={{width: 160,top: 90,left: 70,opacity: 0.8}}/>

                <div
                  className="position-absolute"
                  style={{
                    width: "100%",
                    bottom: 0,
                    left: 0,
                    padding: 10,
                    background: "rgba(255,127,0,0.5)",
                    textAlign: "left"
                  }}>
                  <p className="text-primary fs-4 m-0">{dataGlasses.name}</p>
                  <p className="m-0">{dataGlasses.desc}</p>
                </div>

              </div>
            </div>

            <div className="col-6">
              <img src="/img/model.jpg" alt="" style={{ width: 300 }} />
            </div>

          </div>
        </div>

        {/* GLASSES LIST */}
        <div className="bg-light text-center w-75 mx-auto mt-5 p-3 rounded">
          <div className="row justify-content-center">
            {arrGlasses.map((glasses) => (
              <div className="col-md-2 col-4" key={glasses.id}>
                <img src={glasses.url}alt="..."style={styleImg}onClick={(e) =>setDataGlasses(glasses)}/>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
