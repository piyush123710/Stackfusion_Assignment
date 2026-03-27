from rest_framework import serializers

from .models import Booking, ParkingLot, Slot, Vehicle


class ParkingLotSerializer(serializers.ModelSerializer):
    class Meta:
        model = ParkingLot
        fields = "__all__"


class SlotSerializer(serializers.ModelSerializer):
    class Meta:
        model = Slot
        fields = "__all__"


class VehicleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vehicle
        fields = "__all__"


class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = "__all__"
        read_only_fields = ["start_time", "end_time"]

    def to_representation(self, instance):
        representation = super().to_representation(instance)
        representation["slot"] = SlotSerializer(instance.slot).data
        representation["vehicle"] = VehicleSerializer(instance.vehicle).data
        # Include lot information in slot if possible
        representation["slot"]["lot"] = ParkingLotSerializer(instance.slot.lot).data
        return representation
