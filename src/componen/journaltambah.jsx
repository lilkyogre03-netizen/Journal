import { useState } from "react";
// import JournalForm from "./journalform";
import JournalUi from "./JournalUi";


function JournalTambah ({ nama, pesan, gambar }){

    const [tambah,settambah]= useState([]);
    // const saattambah = () => {settambah(!tambah)};
    // const journalbaru=<JournalUi nama={nama} pesan={pesan} gambar={gambar} />;
    
   const journalshow = (
    <div class="flex justify-center">
        <div className="carousel w-200 ">
            {tambah.map((jurnal, index) => (
            <div id={`slide${index}`} className="carousel-item relative w-full  ">
                <JournalUi  nama={jurnal.nama} pesan={jurnal.pesan} gambar={jurnal.gambar} />
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                <a href={`#slide${index - 1}`} className="btn btn-circle">ka</a>
                <a href={`#slide${index + 1}`} className="btn btn-circle">ki</a>
                </div>
            </div>
            ))}
        </div></div>
        )
    return(
        <>
        <div class="text-center ml-80">
        <button className="btn"  onClick={() => settambah([...tambah,{  nama,  pesan,  gambar }])}>
            Add Journal</button>
        </div>
        <div className="divider mt-40 bg-stone-600"></div>
        {journalshow}
        </>
    )}

export default JournalTambah;