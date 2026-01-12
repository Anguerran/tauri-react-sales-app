import { FC } from 'react';
import { HistoryItem } from './HistoryItem';

type Props = {
    
};

export const HistoryList: FC<Props> = (props) => {
    const { } = props;
    
    return <div className='space-y-2 h-[50svh] overflow-auto'>
        {Array.from({ length: 15 }).map((_, index) => (
         <HistoryItem title={`Kossam ${index + 1}`} currency='F' price={100} />
        ))} 
    </div>;
}