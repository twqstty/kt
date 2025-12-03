import React from "react";

const DataF = [
	{
		name: "Все",
		code: "All",
	},
	{
		name: "Арбатская",
		code: "Arbat",
	},
	{
		name: "Александровский сад",
		code: "Alexanders Garden",
	},
	{
		name: "Московская",
		code: "Moscow",
	},
	{
		name: "Парк Культуры",
		code: "Culture",
	},
	{
		name: "Театральная",
		code: "Theater",
	},
];

const FilterCafes = ({ value, onChange }) => {
	return (
		<div className="controls">
			<select
				name="subway"
				id="subway"
				value={value}
				onChange={(e) => onChange(e.target.value)}
			>
				{DataF.map((opt) => (
					<option key={opt.code} value={opt.code}>
						{opt.name}
					</option>
				))}
			</select>
		</div>
	);
}

export default FilterCafes;