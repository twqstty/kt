import FilterCafes from "./FilterCafes";
import cafesData from "../__fixtures__/cafes.js";

const CafesTable = () => {
	const subwayMap = {
		AlexanderGarden: "Александровский сад",
		Moscow: "Московская",
		Arbat: "Арбатская",
		Theatr: "Театральная",
	};

	const cafes = cafesData.cafes.map((cafe) => ({
		...cafe,
		subway: subwayMap[cafe.subwayCode] || cafe.subwayCode,
	}));

	return (
		<div className="cafesTable">
			<FilterCafes />
			<ul className="cardsList">
				{cafes.map((cafe) => (
					<li key={cafe.id} className="card">
						<img
							src={cafe.img || "https://via.placeholder.com/150"}
							alt=""
						/>
						<h2>{cafe.name}</h2>
						<p>{cafe.desc}</p>
						<p>{cafe.address}</p>
						<p>Subway: {cafe.subway}</p>
						<p>{cafe.workTime}</p>
					</li>
				))}
			</ul>
		</div>
	);
};

export default CafesTable;
