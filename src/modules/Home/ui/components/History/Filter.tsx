import dayjs from 'dayjs';
import { FC } from 'react';

type Props = {
    
};

export const Filter: FC<Props> = (props) => {
    const { } = props;
    
    return <div className='py-2 rounded-2xl border'>
        <input value={dayjs().format('YYYY-MM-DD')} type="date" placeholder='Search...' className='w-full px-4 py-2 rounded-2xl outline-none' />
    </div>;
}