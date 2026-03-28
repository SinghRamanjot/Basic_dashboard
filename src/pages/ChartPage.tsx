import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { makeStyles } from "@mui/styles";
import { Theme } from "@mui/material/styles";

const useStyles = makeStyles((theme: Theme) => ({
  chartContainer: {
    textAlign: "center",
  },
  chartTitle: {
    marginBottom: "24px",
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  tooltip: {
    position: "absolute",
    visibility: "hidden",
    backgroundColor: "white",
    border: `1px solid black`,
    padding: "8px",
    borderRadius: "3px",
    fontSize: "12px",
    // boxShadow: theme.shadows[2],
  },
}));

const ChartPage: React.FC = () => {
  const classes = useStyles();
  const chartRef = useRef<SVGSVGElement | null>(null);
  const [width, setWidth] = useState(window.innerWidth * 0.7); // 90% of screen width
  const [height, setHeight] = useState(window.innerHeight * 0.7); // 70% of screen height

  useEffect(() => {
    if (!chartRef.current) return;

    // Data
    const data = [
      {
        week: "W01",
        gm_dollars: 140061.78,
        sales_dollars: 239526.34,
        gm_percent: 58,
      },
      {
        week: "W02",
        gm_dollars: 110391.21,
        sales_dollars: 258634.6,
        gm_percent: 43,
      },
      {
        week: "W03",
        gm_dollars: 101657.28,
        sales_dollars: 263774.46,
        gm_percent: 39,
      },
      {
        week: "W04",
        gm_dollars: 134341.07,
        sales_dollars: 332652.41,
        gm_percent: 40,
      },
      {
        week: "W05",
        gm_dollars: 130398.15,
        sales_dollars: 275162.26,
        gm_percent: 47,
      },
      {
        week: "W06",
        gm_dollars: 137438.96,
        sales_dollars: 319884.6,
        gm_percent: 43,
      },
      {
        week: "W07",
        gm_dollars: 116387.03,
        sales_dollars: 252500.95,
        gm_percent: 46,
      },
      {
        week: "W08",
        gm_dollars: 159070.65,
        sales_dollars: 335894.42,
        gm_percent: 47,
      },
      {
        week: "W09",
        gm_dollars: 88328.55,
        sales_dollars: 174790.68,
        gm_percent: 51,
      },
      {
        week: "W10",
        gm_dollars: 119284.46,
        sales_dollars: 261782.66,
        gm_percent: 46,
      },
      {
        week: "W11",
        gm_dollars: 130099.18,
        sales_dollars: 292137.38,
        gm_percent: 45,
      },
      {
        week: "W12",
        gm_dollars: 139360.58,
        sales_dollars: 284207.55,
        gm_percent: 49,
      },
      {
        week: "W13",
        gm_dollars: 128456.87,
        sales_dollars: 294047.89,
        gm_percent: 44,
      },
      {
        week: "W14",
        gm_dollars: 86661.91,
        sales_dollars: 189073.83,
        gm_percent: 46,
      },
      {
        week: "W15",
        gm_dollars: 151592.15,
        sales_dollars: 271421.42,
        gm_percent: 56,
      },
      {
        week: "W16",
        gm_dollars: 151686.17,
        sales_dollars: 347732.0,
        gm_percent: 44,
      },
      {
        week: "W17",
        gm_dollars: 88672.61,
        sales_dollars: 206735.46,
        gm_percent: 43,
      },
      {
        week: "W18",
        gm_dollars: 81851.01,
        sales_dollars: 175256.89,
        gm_percent: 47,
      },
      {
        week: "W19",
        gm_dollars: 117644.42,
        sales_dollars: 257209.45,
        gm_percent: 46,
      },
      {
        week: "W20",
        gm_dollars: 75460.72,
        sales_dollars: 196483.55,
        gm_percent: 38,
      },
      {
        week: "W21",
        gm_dollars: 89873.37,
        sales_dollars: 232307.36,
        gm_percent: 39,
      },
      {
        week: "W22",
        gm_dollars: 217801.24,
        sales_dollars: 400567.98,
        gm_percent: 54,
      },
      {
        week: "W23",
        gm_dollars: 80015.21,
        sales_dollars: 187739.22,
        gm_percent: 43,
      },
      {
        week: "W24",
        gm_dollars: 99365.58,
        sales_dollars: 233854.94,
        gm_percent: 42,
      },
      {
        week: "W25",
        gm_dollars: 146165.37,
        sales_dollars: 338581.81,
        gm_percent: 43,
      },
      {
        week: "W26",
        gm_dollars: 90708.15,
        sales_dollars: 281071.52,
        gm_percent: 32,
      },
      {
        week: "W27",
        gm_dollars: 180504.75,
        sales_dollars: 276942.13,
        gm_percent: 65,
      },
      {
        week: "W28",
        gm_dollars: 139442.48,
        sales_dollars: 303695.38,
        gm_percent: 46,
      },
      {
        week: "W29",
        gm_dollars: 139216.77,
        sales_dollars: 314421.17,
        gm_percent: 44,
      },
      {
        week: "W30",
        gm_dollars: 100489.04,
        sales_dollars: 262484.91,
        gm_percent: 38,
      },
      {
        week: "W31",
        gm_dollars: 152765.66,
        sales_dollars: 316858.04,
        gm_percent: 48,
      },
      {
        week: "W32",
        gm_dollars: 75704.04,
        sales_dollars: 169452.56,
        gm_percent: 45,
      },
      {
        week: "W33",
        gm_dollars: 167605.48,
        sales_dollars: 340037.18,
        gm_percent: 49,
      },
      {
        week: "W34",
        gm_dollars: 79485.96,
        sales_dollars: 234269.32,
        gm_percent: 34,
      },
      {
        week: "W35",
        gm_dollars: 119596.45,
        sales_dollars: 256836.52,
        gm_percent: 47,
      },
      {
        week: "W36",
        gm_dollars: 120675.47,
        sales_dollars: 260032.26,
        gm_percent: 46,
      },
      {
        week: "W37",
        gm_dollars: 97413.66,
        sales_dollars: 257055.42,
        gm_percent: 38,
      },
      {
        week: "W38",
        gm_dollars: 155962.01,
        sales_dollars: 340058.58,
        gm_percent: 46,
      },
      {
        week: "W39",
        gm_dollars: 37571.16,
        sales_dollars: 161007.9,
        gm_percent: 23,
      },
      {
        week: "W40",
        gm_dollars: 121974.94,
        sales_dollars: 242047.42,
        gm_percent: 50,
      },
      {
        week: "W41",
        gm_dollars: 128438.16,
        sales_dollars: 196580.97,
        gm_percent: 65,
      },
      {
        week: "W42",
        gm_dollars: 71208.94,
        sales_dollars: 201049.32,
        gm_percent: 35,
      },
      {
        week: "W43",
        gm_dollars: 128752.29,
        sales_dollars: 293362.74,
        gm_percent: 44,
      },
      {
        week: "W44",
        gm_dollars: 55866.91,
        sales_dollars: 259462.35,
        gm_percent: 22,
      },
      {
        week: "W45",
        gm_dollars: 134230.98,
        sales_dollars: 358561.15,
        gm_percent: 37,
      },
      {
        week: "W46",
        gm_dollars: 146587.86,
        sales_dollars: 281889.16,
        gm_percent: 52,
      },
      {
        week: "W47",
        gm_dollars: 73497.75,
        sales_dollars: 209428.43,
        gm_percent: 35,
      },
      {
        week: "W48",
        gm_dollars: 133371.47,
        sales_dollars: 233990.84,
        gm_percent: 57,
      },
      {
        week: "W49",
        gm_dollars: 73773.56,
        sales_dollars: 225732.78,
        gm_percent: 33,
      },
      {
        week: "W50",
        gm_dollars: 110037.62,
        sales_dollars: 244378.2,
        gm_percent: 45,
      },
      {
        week: "W51",
        gm_dollars: 96149.38,
        sales_dollars: 266757.29,
        gm_percent: 36,
      },
      {
        week: "W52",
        gm_dollars: 138093.51,
        sales_dollars: 245570.72,
        gm_percent: 56,
      },
    ];

    // Dimensions
    const margin = { top: 50, right: 50, bottom: 50, left: 50 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    // Clear previous SVG
    d3.select(chartRef.current).selectAll("*").remove();

    // Create SVG
    const svg = d3
      .select(chartRef.current)
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // X Scale (Weeks)
    const xScale = d3
      .scaleBand()
      .domain(data.map((d) => d.week))
      .range([0, innerWidth])
      .padding(0.1);

    // Y Scale for GM Dollars
    const yScaleGM = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.gm_dollars)!])
      .range([innerHeight, 0]);

    // Y Scale for GM %
    const yScalePercent = d3
      .scaleLinear()
      .domain([0, 100]) // GM % ranges from 0 to 100
      .range([innerHeight, 0]);

    // Add grid lines for GM Dollars
    svg
      .append("g")
      .attr("class", "grid")
      .call(
        d3
          .axisLeft(yScaleGM)
          .tickSize(-innerWidth)
          .tickFormat("" as any)
      )
      .selectAll("line")
      .attr("stroke", "#ddd")
      .attr("stroke-dasharray", "2,2");

    // Add grid lines for GM %
    svg
      .append("g")
      .attr("class", "grid")
      .attr("transform", `translate(${innerWidth},0)`)
      .call(
        d3
          .axisRight(yScalePercent)
          .tickSize(-innerWidth)
          .tickFormat("" as any)
      )
      .selectAll("line")
      .attr("stroke", "#ddd")
      .attr("stroke-dasharray", "2,2");

    // X Axis
    svg
      .append("g")
      .attr("transform", `translate(0,${innerHeight})`)
      .call(d3.axisBottom(xScale))
      .selectAll("text")
      .style("text-anchor", "middle")
      .style("font-size", "12px");

    // Y Axis for GM Dollars
    svg
      .append("g")
      .call(d3.axisLeft(yScaleGM))
      .append("text")
      .attr("fill", "#000")
      .attr("transform", "rotate(-90)")
      .attr("y", -margin.left)
      .attr("x", -innerHeight / 2)
      .attr("dy", "1em")
      .style("text-anchor", "middle")
      .style("font-size", "12px")
      .text("GM Dollars ($)");

    // Y Axis for GM %
    svg
      .append("g")
      .attr("transform", `translate(${innerWidth},0)`)
      .call(d3.axisRight(yScalePercent))
      .append("text")
      .attr("fill", "#000")
      .attr("transform", "rotate(-90)")
      .attr("y", margin.right)
      .attr("x", -innerHeight / 2)
      .attr("dy", "1em")
      .style("text-anchor", "middle")
      .style("font-size", "12px")
      .text("GM %");

    // Bars for GM Dollars
    svg
      .selectAll(".bar")
      .data(data)
      .enter()
      .append("rect")
      .attr("class", "bar")
      .attr("x", (d) => xScale(d.week)!)
      .attr("y", (d) => yScaleGM(d.gm_dollars))
      .attr("width", xScale.bandwidth())
      .attr("height", (d) => innerHeight - yScaleGM(d.gm_dollars))
      .attr("fill", "#4e79a7")
      .on("mouseover", (event, d) => {
        tooltip
          .style("visibility", "visible")
          .html(
            `week: ${d.week}<br>GM Dollars: $${d.gm_dollars.toLocaleString()}`
          );
      })
      .on("mousemove", (event) => {
        tooltip
          .style("top", event.pageY - 10 + "px")
          .style("left", event.pageX + 10 + "px");
      })
      .on("mouseout", () => {
        tooltip.style("visibility", "hidden");
      });

    // Line for GM %
    const linePercent = d3
      .line<{ week: string; gm_percent: number }>()
      .x((d) => xScale(d.week)! + xScale.bandwidth() / 2)
      .y((d) => yScalePercent(d.gm_percent));

    svg
      .append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#e15759")
      .attr("stroke-width", 2)
      .attr("d", linePercent);

    // Tooltip
    const tooltip = d3
      .select("body")
      .append("div")
      .attr("class", classes.tooltip);
  }, [width, height, classes.tooltip]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth * 0.9);
      setHeight(window.innerHeight * 0.7);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={classes.chartContainer}>
      <h2 className={classes.chartTitle}>
        Dual-Axis Chart: GM Dollars (Bar) and GM % (Line)
      </h2>
      <svg ref={chartRef}></svg>
    </div>
  );
};

export default ChartPage;
