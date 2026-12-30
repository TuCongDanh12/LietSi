from pathlib import Path
from gtts import gTTS

OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "assets" / "audio"
OUT_DIR.mkdir(parents=True, exist_ok=True)

SCRIPTS = [
    (
        "ch1-profile1-voice.mp3",
        """Hồ sơ số một. Anh hùng Lực lượng vũ trang nhân dân Võ Thị Sáu.
Sinh năm 1933 trên vùng đất Đất Đỏ giàu truyền thống cách mạng, Võ Thị Sáu lớn lên giữa những năm tháng thực dân Pháp tái chiếm Nam Bộ. Trong ký ức nhiều thế hệ người Việt Nam, chị thường được nhắc đến như một biểu tượng bất khuất ở Côn Đảo, nhưng trước khi trở thành huyền thoại nơi đảo xa, chị là một chiến sĩ thực thụ của Đội Công an xung phong quận Đất Đỏ.
Năm 1948, khi mới mười lăm tuổi, Võ Thị Sáu đã tham gia hàng ngũ Công an xung phong làm nhiệm vụ trinh sát, liên lạc và trực tiếp đánh phá tề, trừ gian tại địa bàn. Nhỏ người, nhanh nhẹn, chị len lỏi qua những vòng kiểm soát dày đặc của địch để nắm tình hình và hoàn thành nhiều nhiệm vụ nguy hiểm ngay giữa lòng vùng tạm chiếm.
Đầu năm 1950, trong một chuyến công tác tại chợ Đất Đỏ, chị không may sa vào tay giặc. Kẻ thù đưa người nữ chiến sĩ trẻ tuổi đi qua hết nhà tù Đất Đỏ, nhà tù Bà Rịa đến Khám Chí Hòa rồi đày ra Côn Đảo. Đòn roi và những phiên tòa vội vã của chế độ thực dân không bẻ gãy được khí phách của cô gái chưa tròn đôi mươi.
Sáng ngày 23 tháng 01 năm 1952, tại Côn Đảo, Võ Thị Sáu anh dũng hy sinh khi chưa bước qua tuổi mười chín. Trước mũi súng kẻ thù, chị từ chối bịt mắt, giữ trọn tư thế ngẩng cao đầu của một người chiến sĩ Công an nhân dân.
Hơn bốn thập kỷ sau ngày chị ngã xuống, năm 1993, Đảng và Nhà nước đã truy tặng liệt sĩ Võ Thị Sáu danh hiệu cao quý Anh hùng Lực lượng vũ trang nhân dân.""",
    ),
    (
        "ch1-profile2-voice.mp3",
        """Hồ sơ số hai. Ba liệt sĩ Cảnh sát Phòng cháy chữa cháy và Cứu nạn cứu hộ Công an quận Cầu Giấy: Đặng Anh Quân, Đỗ Đức Việt, Nguyễn Đình Phúc.
Chiều ngày 01 tháng 8 năm 2022, giữa một ngày hè bình thường trên phố Quan Hoa, quận Cầu Giấy, Hà Nội, ngọn lửa dữ bùng lên từ một cơ sở kinh doanh karaoke nhiều tầng đã đặt ba cán bộ, chiến sĩ Cảnh sát phòng cháy, chữa cháy và cứu nạn, cứu hộ vào ranh giới mong manh nhất của sinh tử.
Họ thuộc ba thế hệ khác nhau trong cùng một đội hình: đồng chí Đặng Anh Quân sinh năm 1977, người chỉ huy dày dạn kinh nghiệm; đồng chí Đỗ Đức Việt sinh năm 1998, cán bộ trẻ vừa trưởng thành từ mái trường Công an; và chiến sĩ nghĩa vụ Nguyễn Đình Phúc sinh năm 2003, mới mười chín tuổi đời.
Khi tiếp cận hiện trường dày đặc khói độc và nhiệt lượng khắc nghiệt, tổ công tác trực tiếp tiến sâu vào bên trong, hướng dẫn và đưa tám người dân thoát ra ngoài an toàn. Phía trong tòa nhà, các anh vẫn tiếp tục quay ngược trở lại để rà soát xem còn ai mắc kẹt hay không.
Vật liệu xây dựng và kết cấu trần nhà bất ngờ đổ sập trong khoảnh khắc các anh đang ở sâu bên trong hiện trường. Đường rút bị chặn kín. Ba người lính cứu hỏa ở lại mãi mãi trong lớp khói chiều mùng 1 tháng 8.
Ghi nhận tinh thần dũng cảm quên mình vì nhân dân phục vụ, Chủ tịch nước đã truy tặng ba liệt sĩ Huân chương Chiến công hạng Nhất, Thủ tướng Chính phủ cấp Bằng Tổ quốc ghi công và Bộ trưởng Bộ Công an ký quyết định truy thăng cấp bậc hàm cho từng đồng chí.""",
    ),
    (
        "ch1-profile3-voice.mp3",
        """Hồ sơ số ba. Khởi nguồn ngày 27 tháng 7 năm 1947 và dấu ấn người trở về.
Tháng 6 năm 1947, giữa những ngày đầu gian khó của cuộc kháng chiến chống thực dân Pháp, đại diện các cơ quan đoàn thể Trung ương và Quân đội đã họp tại xã Phú Minh, huyện Đại Từ, tỉnh Thái Nguyên để bàn một việc mang ý nghĩa lâu dài: chọn một ngày trong năm để toàn dân tưởng nhớ và chăm lo cho những người đã đổ máu vì độc lập dân tộc.
Chiều ngày 27 tháng 7 năm 1947, tại xã Hùng Sơn, huyện Đại Từ, tỉnh Thái Nguyên, cuộc mít tinh đầu tiên kỷ niệm Ngày Thương binh toàn quốc diễn ra trang trọng. Bức thư của Chủ tịch Hồ Chí Minh được đọc lên trước đông đảo đồng bào và chiến sĩ. Người gửi tặng một chiếc áo lụa, một tháng lương và một bữa ăn của chính mình cùng cán bộ Phủ Chủ tịch, mở đầu cho một đạo lý nhân văn bền bỉ suốt tám thập kỷ.
Tám mươi năm trôi qua, bên cạnh hàng triệu liệt sĩ đã ngã xuống là biết bao thương binh, bệnh binh mang trên mình mảnh đạn và thương tật suốt đời. Với lực lượng Công an nhân dân, đó còn là những cán bộ, chiến sĩ bị thương khi truy bắt tội phạm, giữ bình yên biên giới hay lao vào vùng thiên tai, hỏa hoạn.""",
    ),
]


def main() -> None:
    for filename, text in SCRIPTS:
        out_path = OUT_DIR / filename
        tts = gTTS(text=text, lang="vi", slow=False)
        tts.save(str(out_path))
        print(f"Generated {out_path.name} ({out_path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
