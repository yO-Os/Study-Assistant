import '../Style/GeneralAnalysis.css'

export default function GeneralAnalysis({analystics}){

        const hasData=Array.isArray(analystics) && analystics.length>0

        console.log(analystics);
    return <>
        <div className="GeneralAnalysisContainer">
            <div className="NumOfReviews">
                <span>Total number of content</span>
                <hr />
                <h2>{hasData?(analystics[4]+analystics[5]):0}</h2>
            </div>  
            <div className="Mastered">
                <span>Mastered</span>
                <hr />
                <h2>{hasData?analystics[4]:0}</h2>
            </div>
            <div className="NeedsPractice">
                <span>Needs Parctice</span>
                <hr />
                <h2>{hasData?analystics[5]:0}</h2>
            </div>
            <div className="MostReviewedTopic">
                <span>Most Reviewed Topic</span>
                <hr />
                <h2>{hasData?analystics[1]?.title:'N/A'}</h2>
            </div>
            <div className="LeastReviewedTopic">
                <span>Least Reviewed Topic</span>
                <hr />
                <h2>{hasData?analystics[0]?.title:'N/A'}</h2>
            </div>
            <div className="MostUnderstoodTopic">
                <span>Most Understood Topic</span>
                <hr />
                <h2>{hasData?analystics[3]?.title:'N/A'}</h2>
            </div>
            <div className="LeastUnderstoodTopic">
                <span>Least Understood Topic</span>
                <hr />
                <h2>{hasData?analystics[2]?.title:'N/A'}</h2>
            </div>
        </div>

    </>
}