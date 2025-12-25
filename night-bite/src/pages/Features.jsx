import f1 from '../images/feature1.png';
import f2 from '../images/imgi_2_feature-2.png';
import f3 from '../images/imgi_3_feature-3.png';
import f4 from '../images/imgi_4_feature-4.png';
import f5 from '../images/imgi_5_feature-5.png';

const Features = () => {
    let image = [
        {
            img: f1,
            para: "Late Night Delivery Till 4 am"
        },
        {
            img: f2,
            para : `Order on App Or Call 080-4710607`
        },
        {
            img: f3,
            para: `Delivery within 40 mins`
        },
        {
            img: f4,
            para: `Food for every kind of hunger`
        },
        {
            img: f5,
            para: `Place Bulk orders through App`
        }

    ];
  return (
    <>
      <h1 id='feature'>Features</h1>
      <div className='setimage'>
      {
        image.map(({img, para}, index)=>{
            return (
                    <div key={index}>
                    <img src={img} alt="feature image" />
                    <p>{para}</p>
                   </div>
                
            )
        })
      }
      </div>
    </>
  );
};

export default Features;