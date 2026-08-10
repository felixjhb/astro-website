//import Chart from 'chart.js/auto';

// Returns a value in (0, 1]
function pollRandom() {
    //Math.random() returns a value in range [0, 1)
    let x = 1 - Math.random();
    return x; 
}

// Returns the geometric mean of n random values in (0, 1]
function geometricMeanOfRandoms(n) {
    var value = 1;
    const pow = (1/n);
    for (let i = 0; i < n; i++) {
        value *= Math.pow(pollRandom(), pow);
    }
    return value;
}

function mean(n) {
    return Math.pow((1 - (1/(n+1))), n);
}

function squareOfMean(n) {
    return Math.pow((1 - (1/(n+1))), n * 2);
}

function meanOfSquares(n) {
    return Math.pow((1 - (2/(n+2))), n);
}

function stdDev(n) {
    return Math.sqrt(meanOfSquares(n) - squareOfMean(n));
}

const metaDataLength = 999;
const metaDataLabels = Array.from({length: metaDataLength}, (v, i) => i+1);
const meansData = Array.from({length: metaDataLength}, (v, i) => mean(i+1));

const stdDevData = Array.from({length: metaDataLength}, (v, i) => stdDev(i+1));
// const stdDevEstimateData = Array.from({length: metaDataLength}, (v, i) => Math.pow(i, -0.5) / Math.E);

function generateDataSet(sampleSize, n, boxQuantity = 20) {

    var dataLabels = Array.from({length : boxQuantity}, (v, i) => '(' + String(i/boxQuantity) + ', ' + String((i+1)/boxQuantity) + ']');
    var dataValues = Array.from({length : boxQuantity}, (v, i) => 0);

    for (let i = 0; i < sampleSize; i++) {
        var newValue = geometricMeanOfRandoms(n);
        var index = Math.floor(newValue * boxQuantity);
        dataValues[index]++;
    }

    return {labels : dataLabels, values : dataValues};
}

const smallData = generateDataSet(10000, 5, 20);
const smallDataValues = smallData.values;
const smallDataLabels = smallData.labels;

const mediumData = generateDataSet(10000, 20, 20);
const mediumDataValues = mediumData.values;
const mediumDataLabels = mediumData.labels;

const largeData = generateDataSet(10000, 50, 20);
const largeDataValues = largeData.values;
const largeDataLabels = largeData.labels;

function onChartResize(chart, newSize) {
    if (newSize.width < 500) {
        chart.options.scales.x.display = false;
    } else {
        chart.options.scales.x.display = true;
    }
}

// Generate Histogram from Data
(async function() {
    new Chart(
        document.getElementById('small-n'),
        {
            type: 'bar',
            data: {
                labels: smallDataLabels,
                datasets: [{
                    label: 'Quantity',
                    data: smallDataValues,
                    backgroundColor: 'rgba(255, 99, 132, 1)',
                }]
            },
            options: {
                plugins : {
                    legend : {
                        display : false
                    }
                },
                scales: {
                    y : {
                        beginAtZero : true,
                        max : 5000
                    },
                    x : {
                        display : false
                    }
                },
                datasets : {
                    bar : {
                        barPercentage : 0.9,
                        categoryPercentage : 1
                    }
                },
                responsive : true,
                onResize : onChartResize
            }
        }
    );
    new Chart(
        document.getElementById('medium-n'),
        {
            type: 'bar',
            data: {
                labels: mediumDataLabels,
                datasets: [{
                    label: 'Quantity',
                    data: mediumDataValues,
                    backgroundColor: 'rgb(255, 99, 226)',
                }]
            },
            options: {
                plugins : {
                    legend : {
                        display : false
                    }
                },
                scales: {
                    y : {
                        beginAtZero : true,
                        max : 5000
                    }
                },
                datasets : {
                    bar : {
                        barPercentage : 0.9,
                        categoryPercentage : 1
                    }
                },
                responsive : true,
                onResize : onChartResize
            }
        }
    );
    new Chart(
        document.getElementById('large-n'),
        {
            type: 'bar',
            data: {
                labels: largeDataLabels,
                datasets: [{
                    label: 'Quantity',
                    data: largeDataValues,
                    backgroundColor: 'rgb(120, 99, 255)',
                }]
            },
            options: {
                plugins : {
                    legend : {
                        display : false
                    }
                },
                scales: {
                    y : {
                        beginAtZero : true,
                        max : 5000
                    }
                },
                datasets : {
                    bar : {
                        barPercentage : 0.9,
                        categoryPercentage : 1
                    }
                },
                responsive : true,
                onResize : onChartResize
            }
        }
    );
    new Chart(
        document.getElementById('mean'),
        {
            type: 'line',
            data : {
                labels : metaDataLabels,
                label : 'leg. label',
                datasets : [{
                    label : 'Mean',
                    data : meansData,
                    fill: false,
                    borderColor: 'rgb(75, 192, 192)',
                    tension: 0.1,
                    yAxisID : 'y'
                }]
            },
            options: {
                plugins : {
                    legend : {
                        display : false
                    }
                },
                scales: {
                    y : {
                        beginAtZero : false,
                        type : 'linear',
                        min: 0,
                        max: 1
                    }
                },
                responsive : true,
                onResize : onChartResize
            }
        }
    );
    new Chart(
        document.getElementById('std-dev'),
        {
            type: 'line',
            data : {
                labels : metaDataLabels,
                label : 'leg. label',
                datasets : [{
                    label : 'Standard Deviation',
                    data : stdDevData,
                    fill: false,
                    borderColor: 'rgb(75, 192, 192)',
                    tension: 0.1,
                    yAxisID : 'y',
                } /*, {
                    label : 'Estimate',
                    data : stdDevEstimateData,
                    fill: false,
                    borderColor: 'rgb(75, 75, 192)',
                    tension: 0.1,
                    yAxisID : 'y',
                } */ ]
            },
            options: {
                plugins : {
                    legend : {
                        display : false
                    }
                },
                scales: {
                    y : {
                        beginAtZero : false,
                        type : 'logarithmic'
                    }
                },
                responsive : true,
                onResize : onChartResize
            }
        }
    );
})();