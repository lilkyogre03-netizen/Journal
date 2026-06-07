function JournalUi({ nama, pesan, gambar }) {
  return (
    <>
    <div class="flex justify-center item-center" >
        <div class="border-3 border-slate-800 p-4 w-200  h-150">
                <div class="text-center ">
                    <h1 >JOURNAL {nama}</h1>
                </div>
                <div class="flex flex-row">
                    <div class=" mt-1 border-1  border-slate-500 h-134 w-120">{pesan}</div> 
                    <img src={gambar} alt="" class="size-70 mt-28 ml-4"  />
                </div>
        </div>

    </div>
    </>
  );
}

export default JournalUi;