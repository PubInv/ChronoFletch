# ChronoFletch
A plain-vanilla JS reusable GUI widget that draws a sequence of arrows on MapBox

# Strategy

This project is to make something a GUI widget like flowmap.gl: [https://flowmap.gl/docs/intro/#minimal-example](https://flowmap.gl/docs/intro/#minimal-example)

But one that works on "mapbox".

My recommended strategy is:

1. Create simple webpage that creates a mapbox that will use the arrows.
2. Take Malishka's code out of TemploChron and have it write on that map, drawing arrows.
3. Create a very simple interface so that a programmer can submit a list of pairs of [location,timestamp] to be drawn.
4. Create nice documentation like Flowmap has to make it easy for a programmer to reuse it.
5. Go back to TemploChron and have it use THIS code instead of the code there to prove the widget is reusable.

