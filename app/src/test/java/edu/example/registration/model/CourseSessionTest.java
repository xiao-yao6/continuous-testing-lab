package edu.example.registration.model;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
class CourseSessionTest {
 @Test void initialQuota(){var s=new CourseSession("a","测试",2);assertEquals(2,s.getRemaining());assertFalse(s.isFull());}
 @Test void registerDecrements(){var s=new CourseSession("a","测试",2);s.registerOne();assertEquals(1,s.getRegisteredCount());assertEquals(1,s.getRemaining());}
 @Test void lastPlace(){var s=new CourseSession("a","测试",1);s.registerOne();assertTrue(s.isFull());assertEquals(0,s.getRemaining());}
 @Test void rejectFull(){var s=new CourseSession("a","测试",0);assertThrows(IllegalStateException.class,s::registerOne);assertEquals(0,s.getRegisteredCount());}
 @Test void resetRemovesCount(){var s=new CourseSession("a","测试",2);s.registerOne();s.reset(3);assertEquals(0,s.getRegisteredCount());assertEquals(3,s.getRemaining());}
 @Test void remainingNeverNegative(){var s=new CourseSession("a","测试",1);s.setRemaining(-2);assertEquals(0,s.getRemaining());assertTrue(s.isFull());}
}
