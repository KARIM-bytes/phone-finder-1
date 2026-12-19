import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <div className="purple-gradient-bg min-h-screen py-16">
      <div className="container mx-auto max-w-4xl px-4">
        <h1 className="font-gloock text-4xl md:text-5xl text-center mb-8">About Us</h1>
        
        <Card className="mb-10">
          <CardContent className="pt-6">
            <h2 className="font-gloock text-2xl mb-4">Our Mission</h2>
            <p className="mb-4">
              At inno.8, our mission is to simplify the smartphone buying experience. We understand that with hundreds of options on the market, finding the perfect phone can be overwhelming. That's why we've created a personalized recommendation system that matches you with the ideal smartphone based on your budget and preferences.
            </p>
            <p>
              We believe that technology should work for you, not the other way around. Our goal is to help you find a smartphone that fits seamlessly into your life and meets all your needs without the stress of endless research and comparison.
            </p>
          </CardContent>
        </Card>
        
        <Card className="mb-10">
          <CardContent className="pt-6">
            <h2 className="font-gloock text-2xl mb-4">Our Approach</h2>
            <p className="mb-4">
              We take a data-driven approach to phone recommendations. Our database includes comprehensive specifications and real user reviews for hundreds of smartphones. When you tell us your budget and preferences, our algorithm filters through this data to find the phones that best match your criteria.
            </p>
            <p>
              We pride ourselves on providing unbiased recommendations. We don't promote specific brands or models - we simply show you the phones that objectively meet your needs based on the features that matter most to you.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <h2 className="font-gloock text-2xl mb-4">Our Team</h2>
            <p className="mb-4">
              Our team consists of tech enthusiasts and data analysts who are passionate about helping people find the right technology for their needs. We continuously update our database with the latest smartphone releases and review data to ensure our recommendations are always current and accurate.
            </p>
            <p>
              Feel free to contact us if you have any questions or feedback. We're always looking for ways to improve our service and make your smartphone buying experience even better.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;
