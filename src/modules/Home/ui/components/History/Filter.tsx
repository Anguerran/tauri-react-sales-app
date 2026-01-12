import { FC } from 'react';

type Props = {
    handleChange?: (date: string) => void;
    value?: string;
};

export const Filter: FC<Props> = (props) => {
    const { handleChange, value } = props;
    
    return <div className='py-2 bg-blue-accent/10 rounded-2xl border'>
        <input value={value} onChange={(e) => handleChange?.(e.target.value)} type="date" placeholder='Search...' className='w-full font-bold px-4 py-2 rounded-2xl outline-none' />
    </div>;
}