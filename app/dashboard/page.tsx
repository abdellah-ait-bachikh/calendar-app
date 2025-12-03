"use client"
import { Button } from '@/components/ui/button'
import { AppDispatch, AppRootState } from '@/lib/types';
import { appAction } from '@/reduc/slices/appSlice';
import { useDispatch, useSelector } from 'react-redux';

const HomePage = () => {
   const { isAsideActive } = useSelector((state: AppRootState) => state.app);
  const dispatch = useDispatch<AppDispatch>();
  const handelToggleAside = () => {
    dispatch(appAction.setisAsideActive(!isAsideActive));
  };
  return (<div className='h-[200vh]'>

    <div>HomePage</div>
    <Button onClick={handelToggleAside}>test</Button>
  </div>
  )
}

export default HomePage