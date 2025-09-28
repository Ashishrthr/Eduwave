import React, { useRef } from 'react'
import video from '../../assets/vid.mp4'

const Video = ({playState, setPlayState}) => {
    const player = useRef();
    const closePlayer = (e)=>{
        if(e.target === player.current){
            setPlayState(false);
        }
    }

  return (
    <div className={`video-player fixed top-0 left-0 bg-[rgba(0,0,0,0.9)] w-full h-full flex items-center justify-center z-100 ${playState? '' : 'hidden'}`} onClick={closePlayer} ref={player}>
        <video src={video} autoPlay muted controls className='max-w-[900px] w-[90%] border-2 border-white'></video>
    </div>
  )
}

export default Video