

function JournalForm({ nama, setNama, pesan, setPesan, gambar ,setGambar}) {

  return (
   <> 
   
   <div className="flex flex-col gap-5 ">
    <h1 >NAMA :</h1>
    
      <input 
        value={nama}
        onChange={(e)=> setNama(e.target.value)} /> 
    <h1 >PESAN :</h1>
       <input 
        value={pesan}
        onChange={(e)=> setPesan(e.target.value)} />
    <h1>INPUT GAMBAR</h1>
    <input
      type="file"
      accept="image/*"
      onChange={(e) => {
        const file = e.target.files[0]
        if (file) setGambar(URL.createObjectURL(file))
      }}
    />
    </div>
    


</>    
  )
}

export default JournalForm;