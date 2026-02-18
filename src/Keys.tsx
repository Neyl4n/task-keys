import { useState, useEffect } from 'react';

interface IItem {
    id: number;
    name: string;
}

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const [data, setData] = useState<IItem[]>([]);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editValue, setEditValue] = useState('');

    useEffect(() => {
        const sortedData = [...props.initialData].sort((a, b) => {
            if (props.sorting === 'ASC') {
                return a.id - b.id;
            } else {
                return b.id - a.id;
            }
        });
        setData(sortedData);
    }, [props.initialData, props.sorting]);

    const handleClick = (item: IItem) => {
        setEditingId(item.id);
        setEditValue(item.name);
    };

    const handleKeyDown = (e: React.KeyboardEvent, item: IItem) => {
        if (e.key === 'Enter') {
            setData((prev) =>
                prev.map((i) =>
                    i.id === item.id ? { ...i, name: editValue } : i,
                ),
            );
            setEditingId(null);
        } else if (e.key === 'Escape') {
            setEditingId(null);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEditValue(e.target.value);
    };

    const handleBlur = () => {
        setEditingId(null);
    };

    return (
        <>
            {data.map((item) => (
                <div key={item.id}>
                    {editingId === item.id ? (
                        <input
                            value={editValue}
                            onChange={handleChange}
                            onKeyDown={(e) => handleKeyDown(e, item)}
                            onBlur={handleBlur}
                            autoFocus
                        />
                    ) : (
                        <span onClick={() => handleClick(item)}>
                            {item.name}
                        </span>
                    )}
                </div>
            ))}
        </>
    );
}
