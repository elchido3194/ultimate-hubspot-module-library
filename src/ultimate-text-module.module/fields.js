module.exports = fieldOptions => {
	return [
		{
			id: "repeated_text",
			name: "text",
			label: "Text",
			type: "group",
			occurrence: {
				min: 0,
				max: null,
				default: 1,
				sorting_label_field: "cards.text"
			},
			default: [
				{
					tag: "span",
					text: "This is the Ultimate Text Module"
				}
			],
			children: [
				{
					required: true,
					inline_help_text: "Please select which text tag you would like to use",
					type: "choice",
					name: "tag",
					label: "Tag",
					choices: [
						["span", "Span"],
						["h1", "H1"],
						["h2", "H2"],
						["h3", "H3"],
						["h4", "H4"],
						["h5", "H5"],
						["h6", "H6"],
						["p", "Paragraph"]
					],
					default: "span"
				},
				{
					required: true,
					inline_help_text: "Please insert the text here",
					type: "text",
					name: "text",
					label: "Text",
					default: "This is the Ultimate Text Module"
				},
				{
					name: "text_alignment",
					label: "Text Alignment",
					help_text: "Please select where should the text be aligned to",
					type: "choice",
					display: "ratio",
					choices: [
						["left","Left"],
						["center","Center"],
						["right","Right"]
					],
					default: "left",
				},
				{
					id: "advanced_options_tag",
					name: "advanced_options",
					label: "Advanced Options",
					type: "group",
					children: [
						{
							inline_help_text: "Please insert the general CSS/JS classes here. These classes will be added to the parent/wrapper tag of the whole module",
							type: "text",
							name: "classes",
							label: "CSS/JS Classes",
							occurrence: {
								min: 0,
								max: null,
								default: 1,
								sorting_label_field: ""
							},
						}
					],
				}
			]
		},
		{
			id: "advanced_options_general",
			name: "advanced_options",
			label: "Advanced Options",
			inline_help_text: "Advanced Options affect the whole module. If you would like to see the options per tag, please check each tag.",
			help_text: "Advanced Options allow you to update",
			type: "group",
			children: [
				{
					id: "class",
					name: "class",
					label: "CSS/JS Class",
					type: "group",
					children: [
						{
							inline_help_text: "Please insert the general CSS/JS classes here. These classes will be added to the parent/wrapper tag of the whole module",
							type: "text",
							name: "classes",
							label: "CSS/JS Classes",
							default: ["ul-text"],
							occurrence: {
								min: 0,
								max: null,
								default: 1,
								sorting_label_field: ""
							},
						}
					],
				}
			],
		}

	]
}
