import { useState, useEffect } from 'react';

const PokeonList = () => {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('http://localhost:5000/v3/pokemon');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const jsonData = await response.json();
                setData(jsonData.data);
                console.log(jsonData.data);

                setIsLoading(false);
            } catch (err) {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div>
            <h1>Pokemen List</h1>
            {data.map((pok: any) => (
                <div><header key={pok.id}>
                    <p>{pok.id} -{pok.name.english}</p>
                    <p>{pok.species}</p>
                    <img src={pok.image.thumbnail} alt="" />

                </header></div>

            ))}
        </div>
    );
};

export default PokeonList;
